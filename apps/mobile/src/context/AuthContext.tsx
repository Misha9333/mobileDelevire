import * as SecureStore from "expo-secure-store";
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { api, Role } from "../api/client";

type User = { id: string; email: string; fullName: string; role: Role };

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: { email: string; password: string; fullName: string; phone?: string; role?: Role }) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    SecureStore.getItemAsync("user")
      .then((value) => setUser(value ? JSON.parse(value) : null))
      .finally(() => setLoading(false));
  }, []);

  const persist = async (response: Awaited<ReturnType<typeof api.login>>) => {
    await SecureStore.setItemAsync("accessToken", response.accessToken);
    await SecureStore.setItemAsync("refreshToken", response.refreshToken);
    await SecureStore.setItemAsync("user", JSON.stringify(response.user));
    setUser(response.user);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login: async (email, password) => persist(await api.login(email, password)),
      register: async (payload) => persist(await api.register(payload)),
      logout: async () => {
        await SecureStore.deleteItemAsync("accessToken");
        await SecureStore.deleteItemAsync("refreshToken");
        await SecureStore.deleteItemAsync("user");
        setUser(null);
      }
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
