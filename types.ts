export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  tags?: string[];
  badge?: {
    text: string;
    color: string;
  };
}

export interface OpeningHour {
  day: string;
  time: string;
}

export interface InstaPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
}