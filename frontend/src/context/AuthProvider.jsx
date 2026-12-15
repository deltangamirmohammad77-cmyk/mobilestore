import { useState } from "react";
import { AuthContext } from "./store";

async function hash(text) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(bytes))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const readUsers = () => read("users", []);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read("session", null));

  const saveSession = (u) => {
    const safe = { name: u.name, email: u.email, phone: u.phone };
    localStorage.setItem("session", JSON.stringify(safe));
    setUser(safe);
  };

  async function register({ name, email, phone, password }) {
    const users = readUsers();
    if (users.some((u) => u.email === email.toLowerCase()))
      return { ok: false, reason: "exists" };
    const record = {
      name,
      email: email.toLowerCase(),
      phone,
      password: await hash(password),
    };
    localStorage.setItem("users", JSON.stringify([...users, record]));
    saveSession(record);
    return { ok: true };
  }

  async function login({ email, password }) {
    const found = readUsers().find((u) => u.email === email.toLowerCase());
    if (!found || found.password !== (await hash(password)))
      return { ok: false };
    saveSession(found);
    return { ok: true };
  }

  function logout() {
    localStorage.removeItem("session");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
