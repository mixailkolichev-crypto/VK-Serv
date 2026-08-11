export type Language = 'ru' | 'kz';

export interface ServiceItem {
  id: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  icon: string; // Lucide icon name identifier
  badge: Record<Language, string>;
  description: Record<Language, string>;
  deliverables: Record<Language, string[]>;
  turnaround: Record<Language, string>;
  priceRange: Record<Language, string>;
  popularFor: Record<Language, string>;
}

export interface Article {
  id: string;
  title: Record<Language, string>;
  category: string;
  categoryName: Record<Language, string>;
  readTime: Record<Language, string>;
  date: string;
  excerpt: Record<Language, string>;
  fullContent: Record<Language, {
    introduction: string;
    keyPoints: string[];
    sections: {
      heading: string;
      body: string;
      callout?: string;
    }[];
    summary: string;
  }>;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: Record<Language, string>;
  company: Record<Language, string>;
  role: Record<Language, string>;
  rating: number;
  comment: Record<Language, string>;
  avatar: string;
  verifiedDoc?: string;
}

export interface FAQItem {
  id: string;
  category: 'general' | 'terms' | 'registry' | 'marketplaces';
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export interface WorkflowStep {
  number: number;
  title: Record<Language, string>;
  duration: Record<Language, string>;
  description: Record<Language, string>;
  details: Record<Language, string[]>;
}

export interface TargetAudience {
  id: string;
  title: Record<Language, string>;
  badge: Record<Language, string>;
  icon: string;
  problem: Record<Language, string>;
  solution: Record<Language, string>;
  recommendedDocs: Record<Language, string[]>;
}

export interface CalculatorFormData {
  category: string;
  businessType: string;
  urgency: string;
  phone: string;
  name: string;
  comment: string;
}
