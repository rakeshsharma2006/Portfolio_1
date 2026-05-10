import { PROFILE } from "@/data/profile";

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "alex-founder",
    quote:
      `${PROFILE.shortName} delivered exactly what we needed: a clean, fast Flutter app with Firebase integration. Communication was clear throughout the project.`,
    author: "Alex M.",
    role: "Startup Founder",
    initials: "AM",
    rating: 5,
  },
  {
    id: "sarah-product",
    quote:
      "The admin panel he built made managing our platform incredibly easy. Great attention to detail and very responsive during development.",
    author: "Sarah K.",
    role: "Product Manager",
    initials: "SK",
    rating: 5,
  },
  {
    id: "jordan-ceo",
    quote:
      "Professional, reliable and technically sharp. Our MVP was ready ahead of schedule with zero major bugs. Highly recommended.",
    author: "Jordan R.",
    role: "CEO",
    initials: "JR",
    rating: 5,
  },
];

export const testimonials = TESTIMONIALS;
