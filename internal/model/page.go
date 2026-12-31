package model

import "time"

type TrustMetric struct {
	Icon  string `json:"icon,omitempty"`
	Value string `json:"value"`
	Label string `json:"label"`
}

type SocialChannel struct {
	ID      string `json:"id"`
	Label   string `json:"label"`
	Handle  string `json:"handle"`
	Desc    string `json:"desc"`
	Href    string `json:"href"`
	Icon    string `json:"icon"`
	Compact bool   `json:"compact"`
}

type FeaturedOffer struct {
	ID          string `json:"id"`
	Eyebrow     string `json:"eyebrow"`
	Title       string `json:"title"`
	Description string `json:"description"`
	CTA         string `json:"cta"`
	Meta        string `json:"meta"`
	Href        string `json:"href"`
}

type BentoTile struct {
	ID       string `json:"id"`
	Variant  string `json:"variant"` // "warm" | "cool"
	Icon     string `json:"icon"`
	Tag      string `json:"tag"`
	Title    string `json:"title"`
	Subtitle string `json:"subtitle"`
	Href     string `json:"href"`
}

type ServiceLink struct {
	ID       string `json:"id"`
	Title    string `json:"title"`
	Subtitle string `json:"subtitle"`
	Badge    string `json:"badge,omitempty"`
	Icon     string `json:"icon"`
	Tone     string `json:"tone"` // "amber" | "emerald" | "violet" | "sky" | "rose"
	Href     string `json:"href"`
}

type BrochureConfig struct {
	Eyebrow     string `json:"eyebrow"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Placeholder string `json:"placeholder"`
	ButtonText  string `json:"buttonText"`
}

type ThemeConfig struct {
	StyleMode     string `json:"styleMode"`     // "bold" | "editorial"
	PaletteID     string `json:"paletteId"`     // named palette or "custom"
	CustomColor   string `json:"customColor"`   // "#RRGGBB"
	HeaderMedia   string `json:"headerMedia"`   // "image" | "logo"
	HeroImageID   string `json:"heroImageId"`   // "portrait" | "studio" | "custom"
	CustomHeroURL string `json:"customHeroUrl"` // "/uploads/..."
	IconTone      string `json:"iconTone"`      // "multi" | "brand"
	ColorScheme   string `json:"colorScheme"`   // "light" | "dark" (editorial mode)
}

type SectionOptions struct {
	ShowTelemetry       bool   `json:"showTelemetry"`
	ShowTrustStats      bool   `json:"showTrustStats"`
	ShowVerifiedAndLive bool   `json:"showVerifiedAndLive"`
	ShowBio             bool   `json:"showBio"`
	SocialMode          string `json:"socialMode"` // "icons" | "cards" | "hidden"
	ShowHero            bool   `json:"showHero"`
	ShowBento           bool   `json:"showBento"`
	ShowLinks           bool   `json:"showLinks"`
	ShowBrochure        bool   `json:"showBrochure"`
	ShowHours           bool   `json:"showHours"`
	ShowFooterBrand     bool   `json:"showFooterBrand"`
}

type Page struct {
	Slug          string          `json:"slug"`
	Name          string          `json:"name"`
	Category      string          `json:"category"`
	Bio           string          `json:"bio"`
	Hours         string          `json:"hours"`
	Verified      bool            `json:"verified"`
	TopCtaLabel   string          `json:"topCtaLabel"`
	SocialHeading string          `json:"socialHeading"`
	LinksHeading  string          `json:"linksHeading"`
	TrustMetrics  []TrustMetric   `json:"trustMetrics"`
	Channels      []SocialChannel `json:"channels"`
	Featured      FeaturedOffer   `json:"featured"`
	BentoTiles    []BentoTile     `json:"bentoTiles"`
	Links         []ServiceLink   `json:"links"`
	Brochure      BrochureConfig  `json:"brochure"`
	Theme         ThemeConfig     `json:"theme"`
	Options       SectionOptions  `json:"options"`
	UpdatedAt     time.Time       `json:"updatedAt"`
}

type ClickEvent struct {
	Slug      string    `json:"slug"`
	ItemID    string    `json:"itemId"`
	Label     string    `json:"label"`
	UTMSource string    `json:"utmSource"`
	Referrer  string    `json:"referrer"`
	CreatedAt time.Time `json:"createdAt"`
}

type ClickBreakdownItem struct {
	ItemID string `json:"itemId"`
	Label  string `json:"label"`
	Clicks int    `json:"clicks"`
	Pct    int    `json:"pct"`
}

type AnalyticsSummary struct {
	Slug        string               `json:"slug"`
	TotalClicks int                  `json:"totalClicks"`
	TopAction   string               `json:"topAction"`
	TopSource   string               `json:"topSource"`
	Breakdown   []ClickBreakdownItem `json:"breakdown"`
}

type Lead struct {
	ID        int64     `json:"id"`
	Slug      string    `json:"slug"`
	Email     string    `json:"email"`
	CreatedAt time.Time `json:"createdAt"`
}
