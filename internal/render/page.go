package render

import (
	"bytes"
	"embed"
	"fmt"
	"html/template"
	"math"
	"strconv"
	"strings"

	"riung/internal/model"
)

//go:embed templates/*.html
var templateFS embed.FS

type Renderer struct {
	publicTmpl *template.Template
}

type PublicPageView struct {
	Page            *model.Page
	PublicURL       string
	DisplaySlug     string
	TotalClicks     int
	HeroCoverSrc    string
	HeroCoverPos    string
	CompactChannels []model.SocialChannel
	HasAnyContent   bool
	HasAnyBento     bool
	ShowFooter      bool
	IsCompactPage   bool
	HTMLTheme       string
	HTMLPalette     string
	StageStyle      string
	StageBoldPal    string
	StageHeader     string
	CustomRootStyle template.CSS
	CustomStageCSS  template.CSS
	OGImageURL      string
	QRSvg           template.HTML
}

var iconSVGs = map[string]template.HTML{
	"whatsapp":     `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
	"instagram":    `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>`,
	"linkedin":     `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
	"tiktok":       `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>`,
	"youtube":      `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>`,
	"x":            `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>`,
	"globe":        `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>`,
	"mail":         `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
	"tag":          `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle></svg>`,
	"message":      `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg>`,
	"briefcase":    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
	"chart":        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>`,
	"clipboard":    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>`,
	"help":         `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>`,
	"arrowRight":   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
	"arrowUpRight": `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>`,
}

func New() (*Renderer, error) {
	funcs := template.FuncMap{
		"icon": func(name string) template.HTML {
			if svg, ok := iconSVGs[name]; ok {
				return svg
			}
			return iconSVGs["globe"]
		},
		"lenLinks": func(links []model.ServiceLink) int {
			return len(links)
		},
		"lenChannels": func(ch []model.SocialChannel) int {
			return len(ch)
		},
	}

	tmpl, err := template.New("public.html").Funcs(funcs).ParseFS(templateFS, "templates/public.html")
	if err != nil {
		return nil, fmt.Errorf("parse public template: %w", err)
	}
	return &Renderer{publicTmpl: tmpl}, nil
}

func (r *Renderer) RenderPublicPage(page *model.Page, baseURL string, totalClicks int) ([]byte, error) {
	publicURL := strings.TrimRight(baseURL, "/") + "/" + page.Slug

	// Show all configured channels in both Icon Row and Full Cards modes
	// so adding/removing channels in Studio always reflects immediately.
	compact := page.Channels

	heroSrc := "/static/assets/hero-portrait.jpg"
	heroPos := "center 28%"
	switch page.Theme.HeroImageID {
	case "studio":
		heroSrc = "/static/assets/hero-studio.jpg"
		heroPos = "center 52%"
	case "custom":
		if page.Theme.CustomHeroURL != "" {
			heroSrc = page.Theme.CustomHeroURL
			heroPos = "center 25%"
		}
	}

	styleMode := page.Theme.StyleMode
	if styleMode != "editorial" {
		styleMode = "bold"
	}
	headerMedia := page.Theme.HeaderMedia
	if headerMedia != "logo" {
		headerMedia = "image"
	}
	colorScheme := page.Theme.ColorScheme
	if colorScheme != "dark" {
		colorScheme = "light"
	}

	htmlPalette := ""
	stageBoldPal := ""
	var customRootStyle, customStageCSS string

	if styleMode == "bold" {
		if page.Theme.PaletteID == "custom" {
			stageBoldPal = "custom"
			customStageCSS = buildBoldCustomVarsCSS(page.Theme.CustomColor)
		} else if page.Theme.PaletteID != "" && page.Theme.PaletteID != "emerald-lime" {
			stageBoldPal = page.Theme.PaletteID
		}
	} else {
		if page.Theme.PaletteID == "custom" {
			htmlPalette = "custom"
			customRootStyle = buildEditorialCustomVarsCSS(page.Theme.CustomColor, colorScheme == "dark")
		} else if page.Theme.PaletteID != "" && page.Theme.PaletteID != "coral" {
			htmlPalette = page.Theme.PaletteID
		}
	}

	hasAnyBento := page.Options.ShowHero || (page.Options.ShowBento && len(page.BentoTiles) > 0)
	hasSocial := page.Options.SocialMode != "hidden" && len(page.Channels) > 0
	hasLinks := page.Options.ShowLinks && len(page.Links) > 0
	hasAnyContent := hasSocial || hasAnyBento || hasLinks || page.Options.ShowBrochure
	isCompact := !hasAnyBento && !hasLinks && !page.Options.ShowBrochure

	ogImg := strings.TrimRight(baseURL, "/") + heroSrc

	view := PublicPageView{
		Page:            page,
		PublicURL:       publicURL,
		DisplaySlug:     "riung.id/" + page.Slug,
		TotalClicks:     totalClicks,
		HeroCoverSrc:    heroSrc,
		HeroCoverPos:    heroPos,
		CompactChannels: compact,
		HasAnyContent:   hasAnyContent,
		HasAnyBento:     hasAnyBento,
		ShowFooter:      page.Options.ShowHours || page.Options.ShowFooterBrand,
		IsCompactPage:   isCompact,
		HTMLTheme:       colorScheme,
		HTMLPalette:     htmlPalette,
		StageStyle:      styleMode,
		StageBoldPal:    stageBoldPal,
		StageHeader:     headerMedia,
		CustomRootStyle: template.CSS(customRootStyle),
		CustomStageCSS:  template.CSS(customStageCSS),
		OGImageURL:      ogImg,
		QRSvg:           template.HTML(GenerateQRSvg(publicURL)),
	}

	var buf bytes.Buffer
	if err := r.publicTmpl.Execute(&buf, view); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

// GenerateQRSvg builds a deterministic stylized QR SVG on the server.
func GenerateQRSvg(seedText string) string {
	const size = 21
	const cell = 6
	const pad = 2
	const dim = (size + pad*2) * cell

	var hash uint32 = 2166136261
	for i := 0; i < len(seedText); i++ {
		hash ^= uint32(seedText[i])
		hash *= 16777619
	}

	inFinder := func(r, c, top, left int) bool {
		return r >= top && r < top+7 && c >= left && c < left+7
	}
	finderFilled := func(r, c, top, left int) bool {
		dr := r - top
		dc := c - left
		border := dr == 0 || dr == 6 || dc == 0 || dc == 6
		core := dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4
		return border || core
	}

	var sb strings.Builder
	fmt.Fprintf(&sb, `<svg width="144" height="144" viewBox="0 0 %d %d" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Service Hub QR Code">`, dim, dim)
	for r := 0; r < size; r++ {
		for c := 0; c < size; c++ {
			filled := false
			switch {
			case inFinder(r, c, 0, 0):
				filled = finderFilled(r, c, 0, 0)
			case inFinder(r, c, 0, size-7):
				filled = finderFilled(r, c, 0, size-7)
			case inFinder(r, c, size-7, 0):
				filled = finderFilled(r, c, size-7, 0)
			case (r == 7 && (c <= 7 || c >= size-8)) ||
				(c == 7 && (r <= 7 || r >= size-8)) ||
				(r == size-8 && c <= 7) ||
				(c == size-8 && r <= 7):
				filled = false
			default:
				shift := uint((r*size + c) % 24)
				bit := ((hash >> shift) ^ uint32(r*31+c*17)) & 1
				filled = bit == 1 || ((r+c)%5 == 0 && (r*c)%3 == 1)
			}
			if filled {
				x := (c + pad) * cell
				y := (r + pad) * cell
				fmt.Fprintf(&sb, `<rect x="%d" y="%d" width="%d" height="%d" rx="1.4" fill="#14151A"/>`, x, y, cell, cell)
			}
		}
	}
	sb.WriteString(`</svg>`)
	return sb.String()
}

type rgb struct{ r, g, b float64 }

func parseHex(hex string) rgb {
	h := strings.TrimPrefix(strings.TrimSpace(hex), "#")
	if len(h) != 6 {
		return rgb{14, 108, 45}
	}
	rv, err1 := strconv.ParseInt(h[0:2], 16, 64)
	gv, err2 := strconv.ParseInt(h[2:4], 16, 64)
	bv, err3 := strconv.ParseInt(h[4:6], 16, 64)
	if err1 != nil || err2 != nil || err3 != nil {
		return rgb{14, 108, 45}
	}
	return rgb{float64(rv), float64(gv), float64(bv)}
}

func mixRGB(a, b rgb, w float64) rgb {
	return rgb{a.r*w + b.r*(1-w), a.g*w + b.g*(1-w), a.b*w + b.b*(1-w)}
}

func rgbCSS(c rgb, alpha float64) string {
	r := int(math.Round(c.r))
	g := int(math.Round(c.g))
	b := int(math.Round(c.b))
	if alpha < 1 {
		return fmt.Sprintf("rgba(%d, %d, %d, %.2f)", r, g, b, alpha)
	}
	return fmt.Sprintf("rgb(%d, %d, %d)", r, g, b)
}

func rgbToHSL(c rgb) (h, s, l float64) {
	rn, gn, bn := c.r/255, c.g/255, c.b/255
	maxV := math.Max(rn, math.Max(gn, bn))
	minV := math.Min(rn, math.Min(gn, bn))
	l = (maxV + minV) / 2
	if maxV != minV {
		d := maxV - minV
		if l > 0.5 {
			s = d / (2 - maxV - minV)
		} else {
			s = d / (maxV + minV)
		}
		switch maxV {
		case rn:
			h = (gn - bn) / d
			if gn < bn {
				h += 6
			}
		case gn:
			h = (bn-rn)/d + 2
		default:
			h = (rn-gn)/d + 4
		}
		h *= 60
	}
	return h, s, l
}

func hslToRGB(h, s, l float64) rgb {
	c := (1 - math.Abs(2*l-1)) * s
	hh := math.Mod(math.Mod(h, 360)+360, 360)
	x := c * (1 - math.Abs(math.Mod(hh/60, 2)-1))
	m := l - c/2
	var r, g, b float64
	switch {
	case hh < 60:
		r, g, b = c, x, 0
	case hh < 120:
		r, g, b = x, c, 0
	case hh < 180:
		r, g, b = 0, c, x
	case hh < 240:
		r, g, b = 0, x, c
	case hh < 300:
		r, g, b = x, 0, c
	default:
		r, g, b = c, 0, x
	}
	return rgb{(r + m) * 255, (g + m) * 255, (b + m) * 255}
}

func relLum(c rgb) float64 {
	lin := func(v float64) float64 {
		s := v / 255
		if s <= 0.03928 {
			return s / 12.92
		}
		return math.Pow((s+0.055)/1.055, 2.4)
	}
	return 0.2126*lin(c.r) + 0.7152*lin(c.g) + 0.0722*lin(c.b)
}

func buildBoldCustomVarsCSS(hex string) string {
	base := parseHex(hex)
	h, s, _ := rgbToHSL(base)
	if s == 0 {
		s = 0.55
	}
	sat := math.Max(0.32, math.Min(0.88, s))

	outer := hslToRGB(h, sat*0.72, 0.16)
	sheet := hslToRGB(h, sat*0.94, 0.14)
	coverTop := hslToRGB(h, sat*0.85, 0.08)
	coverMid := hslToRGB(h, sat*0.82, 0.19)
	pill := hslToRGB(h, sat*0.86, 0.25)
	pillHover := hslToRGB(h, sat*0.88, 0.31)
	tileA := hslToRGB(h, sat*0.84, 0.23)
	tileB := hslToRGB(h, sat*0.82, 0.19)
	heroStart := hslToRGB(h, sat*0.90, 0.09)
	heroEnd := hslToRGB(h, sat*0.85, 0.22)

	displayHue := math.Mod(h+46, 360)
	display := hslToRGB(displayHue, math.Max(0.75, sat), 0.68)
	displayHover := hslToRGB(displayHue, math.Max(0.75, sat), 0.78)
	displayFg := hslToRGB(h, sat*0.90, 0.09)
	warmGlow := hslToRGB(math.Mod(h+24, 360), sat, 0.55)

	return strings.Join([]string{
		"--bold-outer-bg:" + rgbCSS(outer, 1),
		"--bold-sheet-bg:" + rgbCSS(sheet, 1),
		"--bold-cover-top:" + rgbCSS(coverTop, 1),
		"--bold-cover-mid:" + rgbCSS(coverMid, 1),
		"--bold-cover-glow:" + rgbCSS(display, 0.26),
		"--bold-cover-warm:" + rgbCSS(warmGlow, 0.24),
		"--bold-display-color:" + rgbCSS(display, 1),
		"--bold-display-fg:" + rgbCSS(displayFg, 1),
		"--bold-pill-bg:" + rgbCSS(pill, 1),
		"--bold-pill-hover:" + rgbCSS(pillHover, 1),
		"--bold-tile-a:" + rgbCSS(tileA, 1),
		"--bold-tile-b:" + rgbCSS(tileB, 1),
		fmt.Sprintf("--bold-hero-bg:linear-gradient(155deg,%s 0%%,%s 100%%)", rgbCSS(heroStart, 1), rgbCSS(heroEnd, 1)),
		"--accent-brand:" + rgbCSS(display, 1),
		"--accent-brand-soft:" + rgbCSS(display, 0.18),
		"--hero-accent:" + rgbCSS(display, 1),
		"--hero-cta-bg:" + rgbCSS(display, 1),
		"--hero-cta-fg:" + rgbCSS(displayFg, 1),
		"--hero-cta-hover:" + rgbCSS(displayHover, 1),
		"--hero-tile-secondary:" + rgbCSS(display, 0.28),
	}, ";")
}

func buildEditorialCustomVarsCSS(hex string, isDark bool) string {
	base := parseHex(hex)
	white := rgb{255, 255, 255}
	darkBase := rgb{16, 18, 26}
	lum := relLum(base)

	safeLight := base
	if lum > 0.52 {
		safeLight = mixRGB(base, darkBase, 0.56)
	}
	safeDark := mixRGB(base, white, 0.78)
	if lum < 0.22 {
		safeDark = mixRGB(base, white, 0.58)
	}
	heroBright := mixRGB(base, white, 0.58)
	coolBase := rgb{base.b, (base.g + base.b) / 2, base.r}

	if isDark {
		return strings.Join([]string{
			"--bg-page:" + rgbCSS(mixRGB(base, rgb{10, 11, 15}, 0.05), 1),
			"--bg-orb-warm:" + rgbCSS(base, 0.18),
			"--bg-orb-cool:" + rgbCSS(coolBase, 0.13),
			"--accent-brand:" + rgbCSS(safeDark, 1),
			"--accent-brand-soft:" + rgbCSS(safeDark, 0.17),
			"--hero-accent:" + rgbCSS(heroBright, 1),
			"--tile-warm-accent:" + rgbCSS(heroBright, 1),
		}, ";")
	}

	heroStart := mixRGB(base, rgb{18, 20, 28}, 0.16)
	heroMid := mixRGB(base, rgb{26, 26, 38}, 0.26)
	heroEnd := mixRGB(base, rgb{22, 18, 30}, 0.34)
	return strings.Join([]string{
		"--bg-page:" + rgbCSS(mixRGB(base, rgb{245, 245, 244}, 0.045), 1),
		"--bg-orb-warm:" + rgbCSS(base, 0.15),
		"--bg-orb-cool:" + rgbCSS(coolBase, 0.11),
		"--accent-brand:" + rgbCSS(safeLight, 1),
		"--accent-brand-soft:" + rgbCSS(safeLight, 0.12),
		fmt.Sprintf("--hero-bg:linear-gradient(145deg,%s 0%%,%s 62%%,%s 100%%)", rgbCSS(heroStart, 1), rgbCSS(heroMid, 1), rgbCSS(heroEnd, 1)),
		"--hero-accent:" + rgbCSS(heroBright, 1),
		"--tile-warm-bg:" + fmt.Sprintf("linear-gradient(150deg,%s 0%%,%s 100%%)", rgbCSS(mixRGB(base, white, 0.07), 1), rgbCSS(mixRGB(base, white, 0.15), 1)),
		"--tile-warm-border:" + rgbCSS(safeLight, 0.18),
		"--tile-warm-accent:" + rgbCSS(safeLight, 1),
	}, ";")
}
