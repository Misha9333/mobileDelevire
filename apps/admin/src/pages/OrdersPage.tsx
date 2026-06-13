import { useEffect, useMemo, useState } from "react";
import { api, Order, User } from "../api/client";

const statuses = ["", "CREATED", "CONFIRMED", "ASSIGNED", "ACCEPTED", "PICKED_UP", "IN_TRANSIT", "DELIVERED", "CANCELLED"];

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const couriers = useMemo(() => users.filter((user) => user.role === "COURIER" && user.isActive), [users]);

  async function load() {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    setOrders(await api.orders(params.toString() ? `?${params}` : ""));
    setUsers(await api.users());
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function assign(orderId: string, courierId: string) {
    if (!courierId) return;
    await api.assignCourier(orderId, courierId);
    await load();
  }

  async function updateStatus(orderId: string, value: string) {
    await api.updateStatus(orderId, value);
    await load();
  }

  return (
    <section>
      <header className="page-header">
        <div>
          <h1>Заказы</h1>
          <p>Поиск, фильтрация, назначение курьеров и контроль статусов.</p>
        </div>
        <button onClick={load}>Обновить</button>
      </header>
      <div className="toolbar">
        <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Поиск по номеру или грузу" />
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          {statuses.map((item) => <option key={item} value={item}>{item || "Все статусы"}</option>)}
        </select>
        <button onClick={load}>Применить</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Номер</th>
              <th>Клиент</th>
              <th>Маршрут</th>
              <th>Статус</th>
              <th>Курьер</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.trackingNumber}</td>
                <td>{order.customer?.fullName}</td>
                <td>{order.pickupAddress?.street} {"->"} {order.dropoffAddress?.street}</td>
                <td><span className="badge">{order.status}</span></td>
                <td>{order.courier?.fullName ?? "Не назначен"}</td>
                <td className="actions">
                  <select onChange={(event) => assign(order.id, event.target.value)} defaultValue="">
                    <option value="">Назначить</option>
                    {couriers.map((courier) => <option key={courier.id} value={courier.id}>{courier.fullName}</option>)}
                  </select>
                  <select onChange={(event) => updateStatus(order.id, event.target.value)} defaultValue={order.status}>
                    {statuses.filter(Boolean).map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
