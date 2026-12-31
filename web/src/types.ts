export interface TrustMetric {
  icon?: string;
  value: string;
  label: string;
}

export interface SocialChannel {
  id: string;
  label: string;
  handle: string;
  desc: string;
  href: string;
  icon: string;
  compact: boolean;
}

export interface FeaturedOffer {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  meta: string;
  href: string;
}

export interface BentoTile {
  id: string;
  variant: "warm" | "cool";
  icon: string;
  tag: string;
  title: string;
  subtitle: string;
  href: string;
}

export interface ServiceLink {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  icon: string;
  tone: "amber" | "emerald" | "violet" | "sky" | "rose";
  href: string;
}

export interface BrochureConfig {
  eyebrow: string;
  title: string;
  description: string;
  placeholder: string;
  buttonText: string;
}

export interface ThemeConfig {
  styleMode: "bold" | "editorial";
  paletteId: string;
  customColor: string;
  headerMedia: "image" | "logo";
  heroImageId: "portrait" | "studio" | "custom";
  customHeroUrl: string;
  iconTone: "multi" | "brand";
  colorScheme: "light" | "dark";
}

export interface SectionOptions {
  showTelemetry: boolean;
  showTrustStats: boolean;
  showVerifiedAndLive: boolean;
  showBio: boolean;
  socialMode: "icons" | "cards" | "hidden";
  showHero: boolean;
  showBento: boolean;
  showLinks: boolean;
  showBrochure: boolean;
  showHours: boolean;
  showFooterBrand: boolean;
}

export interface Page {
  slug: string;
  name: string;
  category: string;
  bio: string;
  hours: string;
  verified: boolean;
  topCtaLabel: string;
  socialHeading: string;
  linksHeading: string;
  trustMetrics: TrustMetric[];
  channels: SocialChannel[];
  featured: FeaturedOffer;
  bentoTiles: BentoTile[];
  links: ServiceLink[];
  brochure: BrochureConfig;
  theme: ThemeConfig;
  options: SectionOptions;
  updatedAt?: string;
}

export interface ClickBreakdownItem {
  itemId: string;
  label: string;
  clicks: number;
  pct: number;
}

export interface AnalyticsSummary {
  slug: string;
  totalClicks: number;
  topAction: string;
  topSource: string;
  breakdown: ClickBreakdownItem[];
}

export interface Lead {
  id: number;
  slug: string;
  email: string;
  createdAt: string;
}
