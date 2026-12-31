package analytics

import (
	"context"
	"log"
	"sync"
	"time"

	"riung/internal/model"
	"riung/internal/store"
)

// Tracker buffers click events in memory and flushes them in batches to SQLite
// so viral outbound traffic never blocks public redirects.
type Tracker struct {
	store   *store.Store
	ch      chan model.ClickEvent
	flushCh chan chan struct{}
	done    chan struct{}
	wg      sync.WaitGroup
}

func NewTracker(s *store.Store) *Tracker {
	t := &Tracker{
		store:   s,
		ch:      make(chan model.ClickEvent, 1024),
		flushCh: make(chan chan struct{}, 8),
		done:    make(chan struct{}),
	}
	t.wg.Add(1)
	go t.loop()
	return t
}

func (t *Tracker) Record(ev model.ClickEvent) {
	if ev.CreatedAt.IsZero() {
		ev.CreatedAt = time.Now().UTC()
	}
	select {
	case t.ch <- ev:
	default:
		// Drop rather than stall visitor requests under extreme load.
	}
}

// Flush waits for all currently queued events to persist before reading analytics.
func (t *Tracker) Flush() {
	ack := make(chan struct{})
	select {
	case t.flushCh <- ack:
		<-ack
	case <-t.done:
	}
}

func (t *Tracker) Close() {
	close(t.done)
	t.wg.Wait()
}

func (t *Tracker) loop() {
	defer t.wg.Done()

	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()

	batch := make([]model.ClickEvent, 0, 64)
	flush := func() {
		if len(batch) == 0 {
			return
		}
		ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		if err := t.store.InsertClickBatch(ctx, batch); err != nil {
			log.Printf("analytics flush error: %v", err)
		}
		cancel()
		batch = batch[:0]
	}

	for {
		select {
		case ev := <-t.ch:
			batch = append(batch, ev)
			if len(batch) >= 50 {
				flush()
			}
		case ack := <-t.flushCh:
		drainFlush:
			for {
				select {
				case ev := <-t.ch:
					batch = append(batch, ev)
				default:
					flush()
					close(ack)
					break drainFlush
				}
			}
		case <-ticker.C:
			flush()
		case <-t.done:
			for {
				select {
				case ev := <-t.ch:
					batch = append(batch, ev)
				default:
					flush()
					return
				}
			}
		}
	}
}
