import { useState } from 'react';
import logoImg from '../../assets/Logo_White.png';
import './Header.css';

interface HeaderProps {
  onLogoClick?: () => void;
}

export default function Header({ onLogoClick }: HeaderProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  const handleClick = () => {
    if (onLogoClick) {
      onLogoClick();
    } else {
      // на главной — просто скролл наверх
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      {logoFailed ? (
        <span className="header__logo-fallback" onClick={handleClick} style={{ cursor: 'pointer' }}>
          Art Family
        </span>
      ) : (
        <img
          className="header__logo"
          src={logoImg}
          alt="Art Family"
          onClick={handleClick}
          onError={() => setLogoFailed(true)}
          style={{ cursor: 'pointer' }}
        />
      )}
    </header>
  );
}