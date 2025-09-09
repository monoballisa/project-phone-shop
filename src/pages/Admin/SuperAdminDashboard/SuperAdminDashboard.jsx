import React from "react";
import Header from "../../../components/Header/Header";
import Sidebar from "../../../components/Sidebar/Sidebar";
import { useAuthStore } from "../../../store/useAuthStore";

export default function SuperAdminDashboard() {
  const role = useAuthStore((state) => state.role);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar role={role} />
      <div style={{ flex: 1 }}>
        <Header />
        <div style={{ padding: "20px" }}>
          <h1>Super Admin Dashboard</h1>
          <p>Супер админ может управлять администраторами и всей системой.</p>
        </div>
      </div>
    </div>
  );
}
