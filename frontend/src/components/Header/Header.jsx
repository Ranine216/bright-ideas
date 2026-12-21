import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';
import styles from './Header.module.css';
import { logout, isLoggedIn } from '../../services/authService';

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={styles.brandHeader}>
      <img src={logo} alt="Bright Ideas Logo" />

      {isLoggedIn() && (
        <button className={styles.logoutButton} onClick={handleLogout}>
          Se déconnecter
        </button>
      )}
    </div>
  );
}

export default Header;