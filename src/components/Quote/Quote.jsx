import React from 'react';
import './Quote.css';

export class Quote extends React.Component {
  constructor(props) {
    super(props);

    this.state = { class: 'hide' };
    this.click = this.func.bind(this);
  }

  func() {
    const value = this.state.class === 'hide' ? 'show' : 'hide';
    this.setState({ class: value });
  }

  render() {
    return (
      <div className="quote">
        <button className="quote__button" type="button" onClick={this.click}>
          Цитата
        </button>

        <div>
          <p className={this.state.class}>
            "Телевизор отупляет и убивает много времени. Выключите его, и вы сохраните несколько клеток вашего мозга.
            Однако будьте осторожны - отупеть можно и за компьютером Apple".
            <br />
            "Будь честен с самим собой, и с людьми, всегда делай все вовремя, никогда не сдавайся, иди к своим целям,
            даже если все плохо".
            <br />
            <br />
            <span>{this.props.author}</span>
          </p>
        </div>
      </div>
    );
  }
}
