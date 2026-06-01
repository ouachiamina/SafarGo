import client from "./client";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  country?: string;
  photo?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const authApi = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await client.post("/auth/login", { email, password });
    return data;
  },

  async register(payload: {
    name: string;
    email: string;
    phone?: string;
    country?: string;
    password: string;
  }): Promise<AuthResponse> {
    const { data } = await client.post("/auth/register", payload);
    return data;
  },

  async logout(): Promise<void> {
    await client.post("/auth/logout");
  },

  async getUser(): Promise<User> {
    const { data } = await client.get("/auth/user");
    return data;
  },

  async updateUser(payload: Partial<User>): Promise<User> {
    const { data } = await client.put("/auth/user", payload);
    return data;
  },

  async changePassword(old_password: string, new_password: string): Promise<void> {
    await client.put("/auth/password", { old_password, new_password });
  },

  async forgotPassword(email: string): Promise<{ code: string }> {
    const { data } = await client.post("/auth/forgot-password", { email });
    return data;
  },

  async resetPassword(email: string, code: string, password: string): Promise<void> {
    await client.post("/auth/reset-password", { email, code, password });
  },
};
