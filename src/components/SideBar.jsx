import React from "react";
import { NavLink } from "react-router-dom";
import "./side-bar.css";

function SideBar() {
  return (
    <nav className="sidebar">
      <div className="sidebar-profile">
        <div className="profile-avatar">MB</div>
        <div className="profile-info">
          <p className="profile-name">Mr.Blackpen</p>
          <p className="profile-role">Product Manager</p>
        </div>
      </div>

      <div className="sidebar-divider"></div>

      <h2 className="sidebar-title">Navigation</h2>
      <ul className="sidebar-list">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
            Products
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default SideBar;
