export interface Courses {
  title: string;
  category: string;
  instructor: string;
  price: number;
  oldPrice: number;
  rating: number;
  type: 'Paid' | 'Free';
  basis: string;
  technologies: string[];
}
