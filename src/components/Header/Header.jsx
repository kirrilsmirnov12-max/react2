import React, { Component } from 'react';
import './Header.css';

class Header extends Component {
  constructor(props) {
    super(props);

    this.state = {
      theme: 'light',
    };

    this.handleLightTheme = this.handleLightTheme.bind(this);
    this.handleDarkTheme = this.handleDarkTheme.bind(this);
  }

  setTheme(theme) {
    this.setState({ theme });
    document.documentElement.setAttribute('data-theme', theme);

    if (this.props.onThemeChange) {
      this.props.onThemeChange(theme);
    }
  }

  handleLightTheme() {
    this.setTheme('light');
  }

  handleDarkTheme() {
    this.setTheme('dark');
  }

  render() {
    const { theme } = this.state;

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

        <div className="header__theme-switcher" aria-label="Theme switcher">
          <button
            className={`header__theme-button ${theme === 'light' ? 'header__theme-button--active' : ''}`}
            type="button"
            onClick={this.handleLightTheme}
          >
            Light
          </button>
          <button
            className={`header__theme-button ${theme === 'dark' ? 'header__theme-button--active' : ''}`}
            type="button"
            onClick={this.handleDarkTheme}
          >
            Dark
          </button>
        </div>
      </header>
    );
  }
}

export default Header;
