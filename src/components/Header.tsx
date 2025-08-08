import React from 'react';
import butterflyIcon from '../assets/logos/butterfly-icon.svg';
import './Header.css';

const Header: React.FC = () => (
  <header className="header-bar">
    <div className="header-content">
      <div className="header-left">
        <a href="/" className="header-logo-link">
          <img src={butterflyIcon} alt="VibeStrings Logo" className="header-logo" />
        </a>
        <span className="header-title">VibeStrings</span>
      </div>
      <div className="header-right">
        <div className="header-user-icon">
          <span className="user-initial">T</span>
        </div>
      </div>
    </div>
  </header>
);

export default Header;
