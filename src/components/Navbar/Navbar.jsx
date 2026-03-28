import React, { useState } from 'react';
import logo from '../../assets/image.png';
import './Navbar.css';

const navMenuItems = [
  {
    label: 'Insurance Products',
    submenu: [
      {
        heading: 'Term Insurance',
        links: [
          { name: 'Life Insurance', href: '#' },
          { name: 'Best Term Insurance Plan', href: '#' },
          { name: 'Term Insurance for NRI', href: '#' },
          { name: 'What is Term Insurance', href: '#' },
          { name: '1 Crore Term Insurance', href: '#' },
          { name: 'Term Insurance Calculator', href: '#' },
        ],
      },
      {
        heading: 'Health Insurance',
        links: [
          { name: 'Health Insurance', href: '#' },
          { name: 'Family Health Insurance', href: '#' },
          { name: 'Senior Citizen Health Insurance', href: '#' },
          { name: 'Health Insurance for Parents', href: '#' },
          { name: 'Maternity Insurance', href: '#' },
          { name: 'Critical Illness Insurance', href: '#' },
        ],
      },
      {
        heading: 'Investment Plans',
        links: [
          { name: 'Investment Plans with High Returns', href: '#' },
          { name: 'ULIPs', href: '#' },
          { name: 'Child Plans', href: '#' },
          { name: 'Pension Plans', href: '#' },
          { name: 'Guaranteed Return Plans', href: '#' },
          { name: 'Tax Saving Investments', href: '#' },
        ],
      },
      {
        heading: 'Motor Insurance',
        links: [
          { name: 'Car Insurance', href: '#' },
          { name: 'Bike Insurance', href: '#' },
          { name: 'Commercial Vehicle Insurance', href: '#' },
          { name: 'Third Party Insurance', href: '#' },
        ],
      },
    ],
  },
  { label: 'Renew Your Policy', href: '#' },
  { label: 'Claim', href: '#' },
  { label: 'Support', href: '#' },
];

const talkToExpertData = [
  { label: 'Helpline for buying a new policy', number: '+91 87288 03063', tel: '+918728803063', icon: 'sales' },
  { label: 'Helpline for existing policy', number: '+91 92178 43974', tel: '+919217843974', icon: 'service' },
  { label: 'Helpline for claim', number: '+91 87288 03063', tel: '+918728803063', icon: 'claim' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="/" className="navbar__logo">
          <img src={logo} alt="AB Brothers" />
        </a>

        <nav className={`navbar__menu ${menuOpen ? 'open' : ''}`}>
          <ul className="navbar__list">
            {navMenuItems.map((item, idx) => (
              <li
                key={idx}
                className={`navbar__item ${item.submenu ? 'has-dropdown' : ''}`}
                onMouseEnter={() => item.submenu && setActiveDropdown(idx)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href={item.href || '#'} className="navbar__link">
                  {item.label}
                  {item.submenu && <span className="navbar__arrow">▾</span>}
                </a>
                {item.submenu && activeDropdown === idx && (
                  <div className="navbar__dropdown">
                    <div className="navbar__dropdown-grid">
                      {item.submenu.map((section, sIdx) => (
                        <div key={sIdx} className="navbar__dropdown-col">
                          <h4 className="navbar__dropdown-heading">{section.heading}</h4>
                          <ul>
                            {section.links.map((link, lIdx) => (
                              <li key={lIdx}>
                                <a href={link.href}>{link.name}</a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__right">
          <div className="navbar__talk-expert">
            <span className="navbar__talk-btn">Talk to Expert</span>
            <div className="navbar__expert-dropdown">
              {talkToExpertData.map((item, idx) => (
                <a key={idx} href={`tel:${item.tel}`} className="navbar__expert-item">
                  <span className={`navbar__expert-icon ${item.icon}`}></span>
                  <div>
                    <span className="navbar__expert-label">{item.label}</span>
                    <span className="navbar__expert-number">{item.number}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <a href="#" className="navbar__signin">Sign in</a>
          <button
            className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
