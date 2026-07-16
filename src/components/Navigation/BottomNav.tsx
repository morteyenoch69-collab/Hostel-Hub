import React from 'react';
import './BottomNav.css';

interface NavItem {
  icon: string;
  label: string;
  id: string;
}

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const navItems: NavItem[] = [
  { icon: '🏠', label: 'Home', id: 'home' },
  { icon: '🔍', label: 'Search', id: 'search' },
  { icon: '❤️', label: 'Saved', id: 'saved' },
  { icon: '📅', label: 'Bookings', id: 'bookings' },
  { icon: '👤', label: 'Profile', id: 'profile' },
];

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav__container">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`bottom-nav__item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onTabChange(item.id)}
            aria-label={item.label}
            title={item.label}
          >
            <span className="bottom-nav__icon">{item.icon}</span>
            <span className="bottom-nav__label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;