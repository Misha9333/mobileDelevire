const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export type User = { id: string; email: string; fullName: string; phone?: string; role: string; isActive: boolean };
export type Order = {
  id: string;
  trackingNumber: string;
  status: string;
  cargoDescription: string;
  deliveryPrice: string;
  customer?: User;
  courier?: User;
  pickupAddress?: { city: string; street: string; house: string };
  dropoffAddress?: { city: string; street: string; house: string };
};

let accessToken = localStorage.getItem("accessToken");

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers
    }
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(Array.isArray(error.message) ? error.message.join(", ") : error.message);
  }
  return response.json();
}

export const api = {
  login: async (email: string, password: string) => {
    const result = await request<{ accessToken: string; refreshToken: string; user: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    accessToken = result.accessToken;
    localStorage.setItem("accessToken", result.accessToken);
    localStorage.setItem("user", JSON.stringify(result.user));
    return result;
  },
  logout: () => {
    accessToken = null;
    localStorage.clear();
  },
  orders: (params = "") => request<Order[]>(`/orders${params}`),
  users: () => request<User[]>("/users"),
  updateUser: (id: string, data: Partial<User>) => request<User>(`/users/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  assignCourier: (orderId: string, courierId: string) =>
    request<Order>(`/orders/${orderId}/assign-courier`, { method: "PATCH", body: JSON.stringify({ courierId }) }),
  updateStatus: (orderId: string, status: string) =>
    request<Order>(`/orders/${orderId}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
  statisticsOrders: () => request<{ total: number; byStatus: { status: string; count: number }[] }>("/statistics/orders"),
  statisticsUsers: () => request<{ role: string; count: number }[]>("/statistics/users"),
  statisticsRevenue: () => request<{ paidOrders: number; revenue: string; currency: string }>("/statistics/revenue")
};
