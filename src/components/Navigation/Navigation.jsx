import { useState } from "react";
import "./Navigation.css";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleDropdownToggle = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <>
      {/* Main Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            {/* Logo */}
            <div className="logo">
              <div className="logo-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="6" fill="#4F46E5" />
                  <path
                    d="M8 12L16 8L24 12V20L16 24L8 20V12Z"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
              <span className="logo-text">edunity</span>
            </div>

            {/* Navigation Menu */}
            <ul className="nav-menu">
              <li className="nav-item dropdown">
                <a href="#" className="nav-link active">
                  Home <span className="dropdown-arrow">▼</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  About Us
                </a>
              </li>
              <li className="nav-item dropdown">
                <a href="#" className="nav-link">
                  Courses <span className="dropdown-arrow">▼</span>
                </a>
              </li>
              <li className="nav-item dropdown">
                <a href="#" className="nav-link">
                  Pages <span className="dropdown-arrow">▼</span>
                </a>
              </li>
              <li className="nav-item dropdown">
                <a href="#" className="nav-link">
                  Blog <span className="dropdown-arrow">▼</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  Contact
                </a>
              </li>
            </ul>

            {/* Right Side Actions */}
            <div className="navbar-actions">
              <button className="search-btn">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle
                    cx="9"
                    cy="9"
                    r="6"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M14 14L18 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <button className="user-btn">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <circle cx="10" cy="7" r="3" />
                  <path d="M4 18C4 14.6863 6.68629 12 10 12C13.3137 12 16 14.6863 16 18" />
                </svg>
              </button>
              <button className="cta-btn">Contact</button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
