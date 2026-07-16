// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: 'student' | 'owner' | 'admin';
  createdAt: Date;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Hostel Types
export interface Hostel {
  id: string;
  name: string;
  description?: string;
  address: string;
  location: {
    latitude: number;
    longitude: number;
  };
  images: string[];
  rating: number;
  reviewCount: number;
  pricePerSemester: number;
  pricePerYear?: number;
  facilities: string[];
  roomTypes: RoomType[];
  owner: HostelOwner;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface HostelOwner {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface RoomType {
  id: string;
  name: string;
  capacity: number;
  availableRooms: number;
  totalRooms: number;
  price: number;
}

export interface Review {
  id: string;
  hostelId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

// Booking Types
export interface Booking {
  id: string;
  userId: string;
  hostelId: string;
  roomType: string;
  checkInDate: Date;
  checkOutDate: Date;
  duration: 'semester' | 'year' | 'custom';
  totalPrice: number;
  deposit: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  referenceNumber: string;
  createdAt: Date;
}

export interface BookingRequest {
  hostelId: string;
  roomType: string;
  duration: 'semester' | 'year';
  deposit: number;
}

// Payment Types
export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: 'mobile_money' | 'card' | 'bank';
  status: 'pending' | 'completed' | 'failed';
  transactionId?: string;
  createdAt: Date;
}

export interface PaymentRequest {
  bookingId: string;
  amount: number;
  method: 'mobile_money' | 'card' | 'bank';
  reference: string;
}

// Search & Filter Types
export interface SearchFilters {
  priceMin?: number;
  priceMax?: number;
  distance?: number;
  gender?: 'male' | 'female' | 'mixed';
  roomType?: string;
  amenities?: string[];
  verified?: boolean;
  ratingMin?: number;
  sortBy?: 'nearest' | 'cheapest' | 'rating' | 'popular';
}

export interface SearchQuery {
  keyword?: string;
  filters: SearchFilters;
  page: number;
  limit: number;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'booking' | 'payment' | 'hostel' | 'review';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}