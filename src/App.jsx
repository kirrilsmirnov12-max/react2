import React, { Component } from 'react';
import Header from './components/Header/Header.jsx';
import { Quote } from './components/Quote/Quote.jsx';

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      theme: 'light',
    };

    this.handleThemeChange = this.handleThemeChange.bind(this);
  }

  componentDidMount() {
    this.applyTheme(this.state.theme);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.theme !== this.state.theme) {
      this.applyTheme(this.state.theme);
    }
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  handleThemeChange(theme) {
    this.setState({ theme });
  }

  render() {
    const { theme } = this.state;

    return (
      <div className="app">
        <Header theme={theme} onThemeChange={this.handleThemeChange} />
        <main className="main">
          <h1>Цитата</h1>
          <Quote author="Стив Джобс" />
        </main>
      </div>
    );
  }
}

export default App;
