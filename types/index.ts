export interface QuoteFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  pickupZip: string;
  deliveryZip: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  runningCondition: "running" | "non-running" | "partial";
  transportType: "open" | "enclosed" | "expedited";
  message?: string;
  smsConsent: boolean;
  honeypot?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  category: string;
  tags: string[];
  featuredImage: string;
  readTime: number;
  featured?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export interface Service {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon: string;
  features: string[];
  image: string;
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  review: string;
  date: string;
  vehicle?: string;
  verified?: boolean;
  avatar?: string;
  source?: "google" | "trustpilot" | "direct";
}

export interface ActionResult<T = void> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}
