import React from 'react';
import { Link } from 'react-router-dom';

import {
  FaTachometerAlt,
  FaUsers,
  FaCalendarCheck,
  FaMoneyCheckAlt,
  FaChartPie,
  FaClipboardList
} from 'react-icons/fa';

import '../styles/Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo-section">
        <div className="logo-circle">H</div>
        <div>
          <h2>HR Sync</h2>
          <p>HR Suite</p>
        </div>
      </div>

      <div className="menu-title">
        MAIN
      </div>

      <Link to="/">
        <FaTachometerAlt />
        Dashboard
      </Link>

      <Link to="/employees">
        <FaUsers />
        Employees
      </Link>

      <Link to="/attendance">
        <FaCalendarCheck />
        Attendance
      </Link>

      <Link to="/leaves">
        <FaClipboardList />
        Leaves
      </Link>

      <Link to="/analytics">
        <FaChartPie />
        Analytics
      </Link>

      <Link to="/add">
        <FaMoneyCheckAlt />
        Add Employee
      </Link>

    </div>
  );
}

export default Sidebar;