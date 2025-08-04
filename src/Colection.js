import React from "react";

class Colection extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      items: [
        { id: 1, name: "Item 1" },
        { id: 2, name: "Item 2" },
        { id: 3, name: "Item 3" },
        { id: 4, name: "Item 4" },
        { id: 5, name: "Item 5" },
      ],
    };
  }

  componentDidMount() {}
  componentDidUpdate() {}
  componentWillUnmount() {}

  render() {
    return (
      <div>
        {this.state.items.map((item) => (
          <div key={item.id}>
            <span>{item.name} </span>
            <button
              onClick={() =>
                this.setState((prevState) => ({
                  items: prevState.items.filter((i) => i.id !== item.id),
                }))
              }
              style={{ color: "red" }}
            >
              x
            </button>
          </div>
        ))}
      </div>
    );
  }
}
export default Colection;
