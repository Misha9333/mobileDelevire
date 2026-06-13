import { BarChart3, LogOut, Package, Settings, Users } from "lucide-react";

const tabs = [
  { id: "orders", label: "Заказы", icon: Package },
  { id: "users", label: "Пользователи", icon: Users },
  { id: "stats", label: "Статистика", icon: BarChart3 },
  { id: "settings", label: "Настройки", icon: Settings }
];

export function Layout({
  active,
  onTab,
  onLogout,
  children
}: {
  active: string;
  onTab: (tab: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Delivery Admin</div>
        <nav>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} className={active === tab.id ? "nav-item active" : "nav-item"} onClick={() => onTab(tab.id)}>
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </nav>
        <button className="nav-item logout" onClick={onLogout}>
          <LogOut size={18} />
          Выйти
        </button>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
