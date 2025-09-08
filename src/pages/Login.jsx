import React from "react";
import { useAuthStore } from "../store/useAuthStore";

export default function Login() {
  const setRole = useAuthStore((state) => state.setRole);

  const handleLogin = (role) => {
    setRole(role);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Login</h1>
      <button onClick={() => handleLogin("admin")}>Войти как Admin</button>
      <button onClick={() => handleLogin("superadmin")}>
        Войти как Super Admin
      </button>
      <button onClick={() => handleLogin("user")}>Войти как User</button>
    </div>
  );
}
