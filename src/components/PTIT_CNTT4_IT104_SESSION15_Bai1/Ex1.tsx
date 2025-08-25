import React, { Component } from 'react';

type PropsType = {};
type StateType = {
  email: string;
};

export default class Ex1 extends Component<PropsType, StateType> {
  constructor(props: PropsType) {
    super(props);
    this.state = {
      email: ''
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Email đã nhập:", this.state.email);
  };

  render() {
    return (
      <div>
        <h1>Ex1</h1>
        <h3>Email: {this.state.email}</h3>
        <form onSubmit={this.handleSubmit}>
          <input
            type="email"
            value={this.state.email}
            onChange={this.handleChange}
            placeholder="Nhập email của bạn"
          />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
