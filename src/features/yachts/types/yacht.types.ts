export interface Yacht {
  id: string;
  name: string;
  operator: string;
  image: string;
  pricePerHour: number;
  rating: number;
  reviewsCount: number;
  capacity: number;
  location: string;
}

export interface FilterOptions {
  capacity: string;
  minPrice: number;
  maxPrice: number;
  sortBy: string;
}
