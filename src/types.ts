export interface Service {
  id: string;
  name: string;
  description: string;
  iconName: string; // to resolve custom lucide icons dynamically or map them
  popular?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  serviceUsed: string;
  date: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  features: string[];
  duration?: string;
  badge?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'bridal' | 'party' | 'lashes-brows' | 'hair';
  placeholderText: string;
}

export interface SparkleItem {
  id: string;
  top: string;
  left: string;
  size: string;
  delay: string;
  duration: string;
}

export interface TimelineStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: string;
}

export interface WhyChooseUsPoint {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
