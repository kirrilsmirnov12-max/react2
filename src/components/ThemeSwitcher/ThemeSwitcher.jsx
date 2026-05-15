import React, { Component } from 'react';
import './ThemeSwitcher.css';

class ThemeSwitcher extends Component {
  constructor(props) {
    super(props);

    this.handleThemeChange = this.handleThemeChange.bind(this);
  }

  handleThemeChange(event) {
    this.props.onThemeChange(event.target.value);
  }

  render() {
    const { theme } = this.props;

    return (
      <fieldset className="theme-switcher" aria-label="Theme switcher">
        <label className="theme-switcher__option">
          <input
            checked={theme === 'light'}
            name="theme"
            onChange={this.handleThemeChange}
            type="radio"
            value="light"
          />
          <span>Light</span>
        </label>
        <label className="theme-switcher__option">
          <input
            checked={theme === 'dark'}
            name="theme"
            onChange={this.handleThemeChange}
            type="radio"
            value="dark"
          />
          <span>Dark</span>
        </label>
      </fieldset>
    );
  }
}

export default ThemeSwitcher;
