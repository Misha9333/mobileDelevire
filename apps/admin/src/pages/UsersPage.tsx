import { useEffect, useState } from "react";
import { api, User } from "../api/client";

const roles = ["CUSTOMER", "COURIER", "MANAGER", "ADMIN"];

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const load = () => api.users().then(setUsers);
  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function changeRole(user: User, role: string) {
    await api.updateUser(user.id, { role });
    await load();
  }

  async function toggle(user: User) {
    await api.updateUser(user.id, { isActive: !user.isActive });
    await load();
  }

  return (
    <section>
      <header className="page-header">
        <div>
          <h1>Пользователи</h1>
          <p>Управление ролями и блокировкой учетных записей.</p>
        </div>
      </header>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Имя</th>
              <th>Email</th>
              <th>Телефон</th>
              <th>Роль</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <select value={user.role} onChange={(event) => changeRole(user, event.target.value)}>
                    {roles.map((role) => <option key={role}>{role}</option>)}
                  </select>
                </td>
                <td><button onClick={() => toggle(user)}>{user.isActive ? "Активен" : "Заблокирован"}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
