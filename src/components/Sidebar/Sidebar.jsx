import React, { useState } from "react";
import { FaTachometerAlt, FaBox, FaUsers, FaArchive, FaCog } from "react-icons/fa";
import "./sidebar.scss"

export default function Sidebar({ role }) {
  const [active, setActive] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt /> },
    { name: "Товары", icon: <FaBox /> },
    { name: "Клиенты", icon: <FaUsers /> },
    { name: "Архив", icon: <FaArchive /> },
    { name: "Настройки", icon: <FaCog /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">PhoneShop</div>
      <ul className="menu">
        {menuItems.map((item) => (
          <li
            key={item.name}
            className={active === item.name ? "active" : ""}
            onClick={() => setActive(item.name)}
          >
            <span className="icon">{item.icon}</span>
            <span className="text">{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
