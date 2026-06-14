import { getItem } from "../storage/tokenStorage";

export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

export type Role = "CUSTOMER" | "COURIER" | "MANAGER" | "ADMIN";

export type AuthResponse = {
  user: { id: string; email: string; fullName: string; role: Role };
  accessToken: string;
  refreshToken: string;
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getItem("accessToken");
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error(`Cannot connect to API at ${API_URL}. Check Wi-Fi, backend, firewall, and apps/mobile/.env.`);
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(Array.isArray(error.message) ? error.message.join(", ") : error.message);
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

export const api = {
  login: (email: string, password: string) =>
    request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (payload: { email: string; password: string; fullName: string; phone?: string; role?: Role }) =>
    request<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  meOrders: () => request<any[]>("/customer/my-orders"),
  createOrder: (payload: unknown) => request("/orders", { method: "POST", body: JSON.stringify(payload) }),
  trackOrder: (id: string) => request(`/customer/orders/${id}/track`),
  availableOrders: () => request<any[]>("/courier/available-orders"),
  courierOrders: () => request<any[]>("/courier/my-orders"),
  acceptOrder: (id: string) => request(`/courier/orders/${id}/accept`, { method: "POST" }),
  changeCourierStatus: (id: string, status: string) =>
    request(`/courier/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
  allOrders: () => request<any[]>("/orders"),
  users: () => request<any[]>("/users"),
  statisticsOrders: () => request("/statistics/orders"),
  notifications: () => request<any[]>("/notifications"),
  markNotificationRead: (id: string) => request(`/notifications/${id}/read`, { method: "PATCH" })
};
