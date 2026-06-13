import { useState } from "react";
import { api } from "./api/client";
import { Layout } from "./components/Layout";
import { LoginPage } from "./pages/LoginPage";
import { OrdersPage } from "./pages/OrdersPage";
import { SettingsPage } from "./pages/SettingsPage";
import { StatsPage } from "./pages/StatsPage";
import { UsersPage } from "./pages/UsersPage";

export function App() {
  const [authenticated, setAuthenticated] = useState(Boolean(localStorage.getItem("accessToken")));
  const [active, setActive] = useState("orders");

  if (!authenticated) return <LoginPage onLogin={() => setAuthenticated(true)} />;

  return (
    <Layout
      active={active}
      onTab={setActive}
      onLogout={() => {
        api.logout();
        setAuthenticated(false);
      }}
    >
      {active === "orders" ? <OrdersPage /> : null}
      {active === "users" ? <UsersPage /> : null}
      {active === "stats" ? <StatsPage /> : null}
      {active === "settings" ? <SettingsPage /> : null}
    </Layout>
  );
}
