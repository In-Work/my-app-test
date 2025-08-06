import React from "react";
import Items from "./Items";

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

  cb = (id) => {
    this.setState((prevState) => ({
      items: prevState.items.filter((i) => i.id !== id),
    }));
  };

  render() {
    return <Items items={this.state.items} cb={this.cb} />;
  }
}
export default Colection;
