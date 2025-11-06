import { CurriculumItem } from "./curriculum-item";

export interface Course {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  attendees: string;
  companies: string[];
  curriculum: CurriculumItem[];
  requirements: string[];
  features: string[];
  duration: string;
  category: string;
  rating: number;
  lessons: number;
  author: string;
  originalPrice: number;
  level: string;
  tags: string[];
  durationHours: number;
}
