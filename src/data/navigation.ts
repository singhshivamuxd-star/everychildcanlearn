import type { NavItem } from '../types';

export const BOTTOM_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/', iconName: 'Home' },
  { id: 'services', label: 'Services', path: '/services', iconName: 'BookOpen' },
  { id: 'resources', label: 'Resources', path: '/resources', iconName: 'Library' },
  { id: 'about', label: 'About', path: '/about', iconName: 'User' },
  { id: 'contact', label: 'Contact', path: '/contact', iconName: 'MessageCircle' },
];
