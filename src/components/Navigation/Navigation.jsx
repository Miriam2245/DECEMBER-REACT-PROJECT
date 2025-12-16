import { useState } from 'react';
  import './Navigation.css';

  function Navigation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuItems = [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'Portfolio', href: '#portfolio' },
      { name: 'Contact', href: '#contact' }
    ];

    return (
      <nav className="navigation">
        <div className="nav-container">
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'nav-menu-open' : ''}`}>
            {menuItems.map((item, index) => (
              <li key={index} className="nav-item">
                <a 
                  href={item.href}
                  className="nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    );
  }

  export default Navigation;