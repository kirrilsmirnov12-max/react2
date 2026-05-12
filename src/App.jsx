import React, { Component } from 'react';
import Header from './components/Header/Header.jsx';

class App extends Component {
  render() {
    return (
      <div className="app">
        <Header />
        <main className="main">
          <h1>хедер</h1>
        </main>
      </div>
    );
  }
}

export default App;
