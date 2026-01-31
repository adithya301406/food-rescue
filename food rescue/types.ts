
export enum UserRole {
  DONOR = 'DONOR',
  RECEIVER = 'RECEIVER',
  DRIVER = 'DRIVER',
  ADMIN = 'ADMIN'
}

export enum DonationStatus {
  PENDING = 'PENDING',
  CLAIMED = 'CLAIMED',
  PICKED_UP = 'PICKED_UP',
  DELIVERED = 'DELIVERED',
  EXPIRED = 'EXPIRED'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  phoneNumber?: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  organization?: string;
}

export interface Donation {
  id: string;
  donorId: string;
  receiverId?: string;
  driverId?: string;
  foodType: string;
  quantity: string;
  postedAt: Date;
  expiryTime: Date;
  status: DonationStatus;
  pickupLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  deliveryLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  imageUrl?: string;
  safetyConfirmed: boolean;
}

export interface ImpactStats {
  mealsServed: number;
  foodSavedKg: number;
  activeDonors: number;
  activeReceivers: number;
}
