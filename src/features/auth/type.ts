import type { BaseFilterParams, SelectOption, UserRole } from "@/shared/types";
import { PaginatedResponse } from "../../shared/types/index";

export interface IAuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface RegisterDto {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    userId: string;
    email: string;
    fullName: string;
    role: string;
  };
}
export interface AuthState {
  accessToken: string | null;
  role: UserRole | null;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  subscription: {
    hasActiveSubscription: boolean;
    subscriptionStatus?: string;
  };
}

export interface User {
  id: string;
  email: string;
  fullName?: string;
  phone?: string;
  birthday?: string;
  profilePicture?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface AuthActions {
  setAuth: (payload: { accessToken: string; role: UserRole | null }) => void;
  clearAuth: () => void;
}

