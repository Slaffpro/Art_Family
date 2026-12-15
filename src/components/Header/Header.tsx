import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoImg from '../../assets/Logo_White.png';
import './Header.css';

export default function Header() {
  const [logoFailed, setLogoFailed] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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