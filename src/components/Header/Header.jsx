import React, { Component } from 'react';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher.jsx';
import './Header.css';

class Header extends Component {
  render() {
    const { theme, onThemeChange } = this.props;

    return (
      <header className="header">
        <a className="header__logo" href="/">
          React App
        </a>

        <nav className="header__nav" aria-label="Main navigation">
          <a className="header__link" href="/">
            Home
          </a>
          <a className="header__link" href="/about">
            About
          </a>
          <a className="header__link" href="/contacts">
            Contacts
          </a>
        </nav>

        <ThemeSwitcher theme={theme} onThemeChange={onThemeChange} />
      </header>
    );
  }
}

export default Header;
