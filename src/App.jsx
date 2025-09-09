import React from "react";
import { useAuthStore } from "./store/useAuthStore";
import Login from "./pages/Login";
import AdminDashboard from "./pages/Admin/AdminDashboard/AdminDashboard";
import SuperAdminDashboard from "./pages/Admin/SuperAdminDashboard/SuperAdminDashboard";

export default function App() {
  const role = useAuthStore((state) => state.role);

  if (!role) return <Login />;

  if (role === "admin") return <AdminDashboard />;
  if (role === "superadmin") return <SuperAdminDashboard />;

  return <h1>Добро пожаловать, User!</h1>;
}
