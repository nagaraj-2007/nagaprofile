import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const handleClickOutside = (e) => {
      if (
        menuOpen &&
        menuRef.current &&
        toggleRef.current &&
        !menuRef.current.contains(e.target) &&
        !toggleRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="navbar" id="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-logo" aria-label="Naga Raj Home">
          <span className="logo-badge">NR</span>
          <span className="logo-text">Naga Raj</span>
        </a>

        <nav
          ref={menuRef}
          className={`nav-menu${menuOpen ? ' active' : ''}`}
          id="nav-menu"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${activeSection === item.id ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <button
            className="icon-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle light and dark theme"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
          <button
            ref={toggleRef}
            className={`mobile-menu-btn${menuOpen ? ' active' : ''}`}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
