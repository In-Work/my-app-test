import React from "react";
import "./App.css";

const testStyle = { color: "red" };

class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };

    this.handleRemove = this.handleRemove.bind(this);
  }

  handleRemove() {
    this.setState((lastState) => ({ count: lastState.count - 1 }));
  }

  handleReset = () => {
    this.setState(() => ({ count: 0 }));
  };

  componentDidMount() {
    console.log("Mount");
  }

  componentDidUpdate() {
    console.log("Update");
  }

  componentWillUnmount() {
    console.log("Unmount");
  }

  render() {
    const { name } = this.props;
    console.log(`render ${this.state.count}`);

    return (
      <div>
        <div style={testStyle}>
          {name} {this.state.count}
        </div>
        <button
          onClick={() => {
            this.setState((state) => ({ count: state.count + 1 }));
          }}
        >
          +
        </button>
        <button onClick={this.handleRemove}>-</button>
        <button onClick={this.handleReset}>Reset</button>
      </div>
    );
  }
}

export default Counter;
