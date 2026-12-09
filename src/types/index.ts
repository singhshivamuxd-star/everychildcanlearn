export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  accentColor: 'sage' | 'peach' | 'yellow';
  highlights: string[];
  whoItHelps: string[];
  approach: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  highlight?: string;
  isPlaceholder?: boolean;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  readTime: string;
  isFeatured?: boolean;
  hasPdf?: boolean;
  pdfUrl?: string;
  content: string[];
  keyTakeaways: string[];
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  iconName: string;
}
