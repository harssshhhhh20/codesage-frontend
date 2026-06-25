import api from "./api";

export interface User {
  id: number;
  username: string;
  email: string;
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get<User>("/users/me");
  return response.data;
}