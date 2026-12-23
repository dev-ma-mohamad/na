import React from 'react';
function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#accueil" aria-label="NAJM, accueil">
          <span className="brand-mark">N.</span>
          <span className="brand-copy">
            <strong>NAJM</strong>
            <small>Sprint Hub</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="button button-small button-dark nav-join" href="#contact">
          Rejoindre <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}

export default Header;
