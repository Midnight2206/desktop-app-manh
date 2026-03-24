import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../utils/apiClient";

export interface User {
  id: number;
  name: string;
  email: string;
}

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await apiClient.get<User[]>("/api/users");
      return response.data;
    },
    enabled: false, // Disabled by default since API may not exist yet
  });
}

export function useUser(id: number) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: async () => {
      const response = await apiClient.get<User>(`/api/users/${id}`);
      return response.data;
    },
    enabled: !!id && false, // Disabled by default
  });
}
