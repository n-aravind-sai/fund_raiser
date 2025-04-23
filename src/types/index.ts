export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Fundraiser {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  goal: number;
  raised: number;
  createdBy: string;
  createdAt: string;
  poster: string;
}

export interface Donation {
  id: string;
  fundraiserId: string;
  userId: string;
  amount: number;
  message?: string;
  createdAt: string;
  anonymous: boolean;
}