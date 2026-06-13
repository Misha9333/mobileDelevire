import { useEffect, useState } from "react";
import { api } from "../api/client";

export function StatsPage() {
  const [orders, setOrders] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [revenue, setRevenue] = useState<any>(null);
  useEffect(() => {
    Promise.all([api.statisticsOrders(), api.statisticsUsers(), api.statisticsRevenue()]).then(([o, u, r]) => {
      setOrders(o);
      setUsers(u);
      setRevenue(r);
    });
  }, []);

  return (
    <section>
      <header className="page-header">
        <div>
          <h1>Статистика</h1>
          <p>Операционные показатели службы доставки.</p>
        </div>
      </header>
      <div className="stats-grid">
        <div className="metric"><span>Всего заказов</span><strong>{orders?.total ?? 0}</strong></div>
        <div className="metric"><span>Оплачено</span><strong>{revenue?.paidOrders ?? 0}</strong></div>
        <div className="metric"><span>Выручка</span><strong>{revenue?.revenue ?? 0} {revenue?.currency ?? "RUB"}</strong></div>
      </div>
      <div className="split">
        <div>
          <h2>Заказы по статусам</h2>
          {(orders?.byStatus ?? []).map((item: any) => <p key={item.status}>{item.status}: {item.count}</p>)}
        </div>
        <div>
          <h2>Пользователи по ролям</h2>
          {users.map((item) => <p key={item.role}>{item.role}: {item.count}</p>)}
        </div>
      </div>
    </section>
  );
}
