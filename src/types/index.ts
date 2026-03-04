export interface User {
  id: string;
  username: string;
  email: string;
  created: string;
  updated: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
}
