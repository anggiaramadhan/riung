package store

import (
	"context"
	"errors"

	"riung/internal/model"
)

func DefaultPage() *model.Page {
	return &model.Page{
		Slug:          "vervedigital",
		Name:          "Verve Digital",
		Category:      "Web Design & App Engineering Service",
		Bio:           "We design, build, and launch high-converting websites and apps for growing businesses — from strategy to live launch.",
		Hours:         "Mon–Sat · 09:00–18:00 WIB · Global Remote",
		Verified:      true,
		TopCtaLabel:   "Book Call",
		SocialHeading: "Connect With Us",
		LinksHeading:  "Explore Our Service",
		TrustMetrics: []model.TrustMetric{
			{Icon: "star", Value: "4.9/5", Label: "Rating"},
			{Value: "120+", Label: "Launches"},
			{Value: "< 15m", Label: "Avg. Reply"},
		},
		Channels: []model.SocialChannel{
			{ID: "channel-wa", Label: "WhatsApp", Handle: "+62 812-3456-7890", Desc: "Fast project inquiries & direct team chat", Href: "https://wa.me/6281234567890", Icon: "whatsapp", Compact: true},
			{ID: "channel-ig", Label: "Instagram", Handle: "@vervedigital.co", Desc: "UI reels, brand drops & behind-the-scenes", Href: "https://instagram.com", Icon: "instagram", Compact: true},
			{ID: "channel-li", Label: "LinkedIn", Handle: "Verve Digital Studio", Desc: "Client case studies & company updates", Href: "https://linkedin.com", Icon: "linkedin", Compact: true},
			{ID: "channel-tt", Label: "TikTok", Handle: "@vervedigital", Desc: "Short design teardowns & launch stories", Href: "https://tiktok.com", Icon: "tiktok", Compact: false},
			{ID: "channel-yt", Label: "YouTube", Handle: "Verve Digital", Desc: "Product walkthroughs & website makeovers", Href: "https://youtube.com", Icon: "youtube", Compact: false},
			{ID: "channel-x", Label: "X (Twitter)", Handle: "@vervedigital", Desc: "Daily notes on product design & shipping", Href: "https://x.com", Icon: "x", Compact: false},
			{ID: "channel-web", Label: "Official Website", Handle: "vervedigital.co", Desc: "Full portfolio, services & client reviews", Href: "https://example.com", Icon: "globe", Compact: true},
			{ID: "channel-mail", Label: "Email", Handle: "hello@vervedigital.co", Desc: "Partnerships, RFPs & enterprise inquiries", Href: "mailto:hello@vervedigital.co", Icon: "mail", Compact: true},
		},
		Featured: model.FeaturedOffer{
			ID:          "featured-consultation",
			Eyebrow:     "Free Consultation",
			Title:       "Launch Your Website in 14 Days",
			Description: "Custom UI/UX, full-stack build & SEO setup tailored to your business goals.",
			CTA:         "Book Discovery Call",
			Meta:        "30 min · Free",
			Href:        "https://cal.com/example/discovery",
		},
		BentoTiles: []model.BentoTile{
			{ID: "bento-pricing", Variant: "warm", Icon: "tag", Tag: "From $499", Title: "Packages & Pricing", Subtitle: "Compare service tiers", Href: "https://example.com/pricing"},
			{ID: "bento-whatsapp", Variant: "cool", Icon: "message", Tag: "Online", Title: "Chat With Our Team", Subtitle: "Instant WhatsApp reply", Href: "https://wa.me/6281234567890"},
		},
		Links: []model.ServiceLink{
			{ID: "link-services", Title: "Our Core Services", Subtitle: "Landing pages, web apps, mobile UI & rebrands", Badge: "Popular", Icon: "briefcase", Tone: "amber", Href: "https://example.com/services"},
			{ID: "link-cases", Title: "Client Case Studies & Results", Subtitle: "See 40+ shipped projects and measurable ROI", Icon: "chart", Tone: "emerald", Href: "https://example.com/case-studies"},
			{ID: "link-quote", Title: "Request a Custom Quote", Subtitle: "Share your scope and get an estimate within 24h", Badge: "Fast", Icon: "clipboard", Tone: "violet", Href: "https://example.com/quote"},
			{ID: "link-faq", Title: "Process, Timelines & FAQ", Subtitle: "How we work, revision policy & post-launch support", Icon: "help", Tone: "sky", Href: "https://example.com/faq"},
			{ID: "link-website", Title: "Visit Official Website", Subtitle: "vervedigital.co — Full company overview & reviews", Icon: "globe", Tone: "rose", Href: "https://example.com"},
		},
		Brochure: model.BrochureConfig{
			Eyebrow:     "Service Deck & Pricing PDF",
			Title:       "Get our 2026 Service Catalog",
			Description: "Receive our full capabilities overview, timelines, and package rates directly in your inbox.",
			Placeholder: "name@company.com",
			ButtonText:  "Send PDF",
		},
		Theme: model.ThemeConfig{
			StyleMode:   "bold",
			PaletteID:   "emerald-lime",
			CustomColor: "#0E6C2D",
			HeaderMedia: "image",
			HeroImageID: "portrait",
			IconTone:    "multi",
			ColorScheme: "light",
		},
		Options: model.SectionOptions{
			ShowTelemetry:       false,
			ShowTrustStats:      false,
			ShowVerifiedAndLive: true,
			ShowBio:             true,
			SocialMode:          "icons",
			ShowHero:            true,
			ShowBento:           true,
			ShowLinks:           true,
			ShowBrochure:        true,
			ShowHours:           true,
			ShowFooterBrand:     true,
		},
	}
}

func (s *Store) SeedIfEmpty(ctx context.Context) error {
	_, err := s.GetPageBySlug(ctx, "vervedigital")
	if err == nil {
		return nil
	}
	if !errors.Is(err, ErrNotFound) {
		return err
	}
	return s.UpsertPage(ctx, DefaultPage())
}
