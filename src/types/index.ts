export interface User {
  id: string;
  username: string;
  email: string;
}

export interface TourStep {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  position: {
    x: number;
    y: number;
  };
}

export interface Tour {
  id: string;
  title: string;
  description: string;
  steps: TourStep[];
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}