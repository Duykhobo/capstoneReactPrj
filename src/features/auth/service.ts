import { apiClient } from "@/lib/axios";
import type { AuthResponse, IAuthTokens, LoginDto, RegisterDto, User } from "./type";
import { API_ENDPOINTS } from "@/shared/constants";

export const authService = {
  async login(credentials: LoginDto): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials);
    const result = response.data;

    if (!result) throw new Error("Login failed: No data received");

    return result;
  },

  async getMe(): Promise<User> {
    const response = await apiClient.get<User>(API_ENDPOINTS.USER.ME);
    return response.data;
  },

  async refreshToken(refreshToken: string): Promise<IAuthTokens> {
    const response = await apiClient.post<IAuthTokens>(API_ENDPOINTS.AUTH.REFRESH, { refreshToken });
    const result = response.data;

    if (!result) throw new Error("Refresh token failed: No data received");

    return {
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    };
  },

  async register(registerData: RegisterDto): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      registerData as unknown as Promise<AuthResponse>,
    );
    return response.data;
  },

  async logout(): Promise<void> {
    await apiClient.post<void>(API_ENDPOINTS.AUTH.LOGOUT);
  },
};
