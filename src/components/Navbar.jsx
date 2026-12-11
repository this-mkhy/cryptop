import React, { useState } from 'react';
import { Avatar, Button } from 'antd';
import {
  BulbFilled,
  BulbOutlined,
  CloseOutlined,
  FundOutlined,
  HomeOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';

import icon from '../images/BTC_Logo.svg';

const navItems = [
  { to: '/', label: 'Home', icon: <HomeOutlined /> },
  { to: '/cryptocurrencies', label: 'Cryptocurrencies', icon: <FundOutlined /> },
  { to: '/news', label: 'News', icon: <BulbOutlined /> },
];

const Navbar = ({ theme, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <aside className="nav-container">
      <div className="logo-container">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <Avatar src={icon} size={38} />
          <span>Cryptop</span>
        </Link>

        <div className="nav-actions">
          <Button
            type="text"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${nextTheme} theme`}
            aria-pressed={theme === 'dark'}
            title={`Switch to ${nextTheme} theme`}
            icon={theme === 'dark' ? <BulbFilled /> : <BulbOutlined />}
          />
          <Button
            type="text"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            icon={menuOpen ? <CloseOutlined /> : <MenuOutlined />}
          />
        </div>
      </div>

      <nav
        id="primary-navigation"
        className={`nav-links${menuOpen ? ' is-open' : ''}`}
        aria-label="Primary navigation"
      >
        {navItems.map(({ to, label, icon: itemIcon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="nav-link-icon" aria-hidden="true">{itemIcon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Navbar;
