import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Fonctionnalités', href: '#features' },
    { label: 'Tarifs', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="#accueil" onClick={closeMenu}>
          <span className="navbar__logo">PFA</span>
          <span className="navbar__title">Plateforme</span>
        </a>

        <nav className={`navbar__links ${isOpen ? 'is-open' : ''}`}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar__actions">
            <a className="btn btn--ghost" href="#login" onClick={closeMenu}>
              Connexion
            </a>
            <a className="btn btn--primary" href="#signup" onClick={closeMenu}>
              S'inscrire
            </a>
          </div>
        </nav>

        <button
          className={`navbar__toggle ${isOpen ? 'is-open' : ''}`}
          aria-label="Ouvrir le menu"
          aria-expanded={isOpen}
          onClick={toggleMenu}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`navbar__backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
      />
    </header>
  );
};

export default Navbar;
