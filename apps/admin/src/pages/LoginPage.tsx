import { useState } from "react";
import { api } from "../api/client";

export function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("admin@delivery.local");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    try {
      setError("");
      await api.login(email, password);
      onLogin();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка входа");
    }
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={submit}>
        <h1>Delivery Admin</h1>
        <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
        <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" />
        {error ? <p className="error">{error}</p> : null}
        <button type="submit">Войти</button>
      </form>
    </div>
  );
}
