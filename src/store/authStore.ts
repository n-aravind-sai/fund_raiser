import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isModalOpen: boolean;
  isLoginView: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  toggleModal: (isOpen?: boolean) => void;
  setLoginView: (isLogin: boolean) => void;
}

// Mock user data for demo purposes
const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
  },
];

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isModalOpen: false,
  isLoginView: true,

  login: async (email: string, password: string) => {
    if (!email || !password) {
      throw new Error('Please fill in all fields');
    }

    // Simulate API call
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(
          (u) => u.email === email && u.password === password
        );
        
        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          set({
            user: userWithoutPassword as User,
            isAuthenticated: true,
            isModalOpen: false,
          });
          resolve();
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 500);
    });
  },

  signup: async (name: string, email: string, password: string) => {
    if (!name || !email || !password) {
      throw new Error('Please fill in all fields');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }

    if (!email.includes('@')) {
      throw new Error('Please enter a valid email address');
    }

    // Simulate API call
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        const userExists = mockUsers.some((u) => u.email === email);
        
        if (userExists) {
          reject(new Error('An account with this email already exists'));
          return;
        }

        const newUser = {
          id: `${mockUsers.length + 1}`,
          name: name.trim(),
          email: email.trim(),
          password,
        };

        mockUsers.push(newUser);
        
        const { password: _, ...userWithoutPassword } = newUser;
        set({
          user: userWithoutPassword as User,
          isAuthenticated: true,
          isModalOpen: false,
        });
        
        resolve();
      }, 500);
    });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  toggleModal: (isOpen?: boolean) => {
    set((state) => ({ 
      isModalOpen: isOpen !== undefined ? isOpen : !state.isModalOpen,
      isLoginView: true, // Reset to login view when closing modal
    }));
  },

  setLoginView: (isLogin: boolean) => {
    set({ isLoginView: isLogin });
  },
}));