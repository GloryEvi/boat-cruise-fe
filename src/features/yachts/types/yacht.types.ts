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

export interface YachtDetails extends Yacht {
  description: string;
  images: string[];
  included: string[];
  cancellationPolicy: {
    gracePeriod: string;
    description: string;
  };
  host: {
    name: string;
    avatar: string;
    joinedDate: string;
    operatorReviews: number;
  };
  durationOptions: {
    duration: string;
    price: number;
  }[];
}
