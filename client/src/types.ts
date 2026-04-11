export interface LandingPageData {
  html: string;
}

export interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
  timestamp: number;
}

export interface Project {
  id: string;
  name: string;
  createdAt: number;
  lastModified: number;
  messages: ChatMessage[];
  code: string;
  previewData: LandingPageData | null;
}

export interface LandingPageTheme {
  mode: 'light' | 'dark';
  colorPalette: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  ctaText?: string;
  imageKeyword?: string;
}

export interface FeatureItem {
  iconName: string;
  title: string;
  description: string;
}

export interface FeaturesContent {
  title: string;
  subtitle: string;
  features: FeatureItem[];
}

export interface PricingPlan {
  isPopular?: boolean;
  planName: string;
  price: string;
  features: string[];
  buttonText: string;
}

export interface PricingContent {
  title: string;
  description: string;
  plans: PricingPlan[];
}

export interface TestimonialItem {
  quote: string;
  avatarSeed?: string | number;
  name: string;
  role: string;
}

export interface TestimonialsContent {
  title: string;
  testimonials: TestimonialItem[];
}

export interface CtaContent {
  headline: string;
  subheadline: string;
  buttonText: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  title: string;
  items: FaqItem[];
}