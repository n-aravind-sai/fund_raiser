import { create } from 'zustand';
import { Fundraiser } from '../types';

interface FundraiserState {
  fundraisers: Fundraiser[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  fetchFundraisers: () => Promise<void>;
  createFundraiser: (fundraiser: Omit<Fundraiser, 'id' | 'createdAt' | 'raised'>) => Promise<void>;
  getFundraiser: (id: string) => Fundraiser | undefined;
  setSearchTerm: (term: string) => void;
  getMyFundraisers: (userId: string) => Fundraiser[];
}

// Mock data
const mockFundraisers: Fundraiser[] = [
  {
    id: '1',
    title: 'Food',
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    description: 'Support local food initiatives for those in need.',
    goal: 5000,
    raised: 1500,
    createdBy: '1',
    createdAt: new Date().toISOString(),
    poster: 'sana',
  },
];

export const useFundraiserStore = create<FundraiserState>((set, get) => ({
  fundraisers: mockFundraisers,
  loading: false,
  error: null,
  searchTerm: '',
  
  fetchFundraisers: async () => {
    set({ loading: true, error: null });
    
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        set({ fundraisers: mockFundraisers, loading: false });
        resolve();
      }, 500);
    });
  },
  
  createFundraiser: async (fundraiserData) => {
    set({ loading: true, error: null });
    
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newFundraiser: Fundraiser = {
          ...fundraiserData,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
          raised: 0,
        };
        
        set((state) => ({
          fundraisers: [...state.fundraisers, newFundraiser],
          loading: false,
        }));
        
        resolve();
      }, 500);
    });
  },
  
  getFundraiser: (id) => {
    return get().fundraisers.find((f) => f.id === id);
  },
  
  setSearchTerm: (term) => {
    set({ searchTerm: term });
  },
  
  getMyFundraisers: (userId) => {
    return get().fundraisers.filter((f) => f.createdBy === userId);
  },
}));