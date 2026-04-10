import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Home, User, LayoutDashboard, Users, FileText, Clock, MessageCircle, Building2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const links = [
    { to: '/', icon: Home, label: t('home') },
    { to: '/profile', icon: User, label: t('profile') },
    { to: '/dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { to: '/family', icon: Users, label: t('family') },
    { to: '/documents', icon: FileText, label: t('documents') },
    { to: '/deadlines', icon: Clock, label: t('deadlines') },
    { to: '/chat', icon: MessageCircle, label: t('chat') },
    { to: '/village', icon: Building2, label: t('village') },
  ];

  return (
    <nav className="navbar" id="main-navbar">
      <NavLink to="/" className="navbar-brand">
        <div className="brand-icon">🏛️</div>
        <span>JanAI</span>
      </NavLink>

      <ul className={`navbar-links ${isOpen ? 'open' : ''}`}>
        {links.map(link => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => setIsOpen(false)}
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          </li>
        ))}
        <li>
          <div className="lang-toggle">
            <button
              className={`lang-option ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
            <button
              className={`lang-option ${language === 'ta' ? 'active' : ''}`}
              onClick={() => setLanguage('ta')}
            >
              தமிழ்
            </button>
          </div>
        </li>
        <li>
          <div className="offline-badge">
            <span className="offline-dot" />
            {t('offlineMode')}
          </div>
        </li>
      </ul>

      <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </nav>
  );
}
