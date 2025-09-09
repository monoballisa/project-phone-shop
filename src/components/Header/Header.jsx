import React from "react";
import { FaSearch, FaBell } from "react-icons/fa";
import "./header.scss"

export default function Header() {
  return (
    <header className="admin-header">
      <div className="logo">PhoneShop</div>

      <div className="header-actions">
        <div className="search">
          <FaSearch className="icon-search" />
          <input type="text" placeholder="Поиск товаров..." />
        </div>

        <div className="icons">
          <div className="notification">
            <FaBell className="icon-bell" />
            <span className="badge">3</span>
          </div>

          <div className="user">
            <span className="user-initials">A</span>
            <button className="logout">Выйти</button>
          </div>
        </div>
      </div>
    </header>
  );
}
