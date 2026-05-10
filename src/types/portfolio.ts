/**
 * PORTFOLIO TYPE SYSTEM
 * 
 * This file contains the core interfaces for the portfolio data.
 * All assets follow a strict kebab-case naming convention and are
 * relative to the /public folder.
 */

export type ProjectStatus = 'completed' | 'in-progress' | 'planned' | 'archived';

export interface ProjectAsset {
  url: string;
  alt: string;
  caption?: string;
}

export interface ProjectVideo {
  url: string;
  title: string;
  description?: string;
  thumbnail?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string; // Used for dynamic routing (e.g., /projects/battlenix)
  description: string;
  shortDescription: string;
  category: string;
  status: ProjectStatus;
  
  // Asset Paths (Relative to public/)
  thumbnail: string; // Primary preview image
  logo: string;      // Project logo
  
  // Media Collections
  screenshots: ProjectAsset[];
  videos: ProjectVideo[];
  adminVideos?: ProjectVideo[]; // Demos of admin panel functionality
  
  // Technical Details
  technologies: string[];
  features: string[];
  
  // Links & Resources
  links: {
    github?: string;
    live?: string;
    docs?: string;
    apk?: string; // For mobile projects
  };
  
  // Metadata
  client?: string;
  date: string; // ISO format or human readable
}

export interface Skill {
  name: string;
  icon: string; // Path to icon asset
  category: 'frontend' | 'backend' | 'design' | 'tools' | 'other';
  level: number; // 0-100
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
  rating: number;
}

export type TimelineAccent = "emerald" | "amber" | "lavender";

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  accent: TimelineAccent;
  featured?: boolean;
  present?: boolean;
}
