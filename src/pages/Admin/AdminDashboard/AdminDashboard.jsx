import React from "react";
import Header from "../../../components/Header/Header";
import Sidebar from "../../../components/Sidebar/Sidebar";
import { useAuthStore } from "../../../store/useAuthStore";
import "./admin-dashboard.scss"

export default function AdminDashboard() {
  const role = useAuthStore((state) => state.role);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar role={role} />
      <div style={{ flex: 1 }}>
        <Header />
        <div style={{ padding: "20px" }}>
          <h1>Admin Dashboard</h1>
          <p>Здесь админ может управлять товарами, заказами и т.д.</p>
        </div>
      </div>
    </div>
  );
}
