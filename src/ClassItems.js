import React from "react";
import "./App.css";

const testStyle = { color: "red" };

class ClassItems extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      length: 0,
    };
  }

  componentDidMount() {
    console.log("Mount");
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((data) => this.setState({ length: data.length }));
  }

  componentDidUpdate() {
    console.log("Update");
  }

  componentWillUnmount() {
    console.log("Unmount");
  }

  render() {
    const { name } = this.props;
    console.log(`Render`);

    return (
      <div style={testStyle}>
        {name} {this.state.length}
      </div>
    );
  }
}

export default ClassItems;
