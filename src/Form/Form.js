import React from "react";
import Select from "./Select";
import TextBox from "./TextBox";
import TextArea from "./TextArea";
import RarioButtons from "./RarioButtons";
//import CheckBoxes from "./CheckBoxes";

class Form extends React.Component {
  state = {
    select: "",
    selectOptions: [
      { text: "test 1", value: 1 },
      { text: "test 2", value: 2 },
      { text: "test 3", value: 3 },
    ],
    firstName: "",
    message: "",
    checkBox: false,
    checkBoxOptions: [
      { text: "1", value: 1 },
      { text: "2", value: 2 },
      { text: "3", value: 3 },
    ],
    radio: "",
    radioButtonOptions: [
      { text: "a", value: "1" },
      { text: "b", value: "2" },
      { text: "c", value: "3" },
      { text: "d", value: "4" },
    ],
  };

  handleChange = (event) => {
    console.log(event.target.name);
    console.log(event.target.value);

    this.setState({ [event.target.name]: event.target.value });
  };

  handleCheckBoxChange = (event) => {
    this.setState({ [event.target.name]: event.target.checked });
  };

  render() {
    const {
      selectOptions,
      select,
      firstName,
      message,
      radio,
      radioButtonOptions,
      checkBox,
    } = this.state;
    return (
      <React.Fragment>
        <Select
          options={selectOptions}
          onChange={this.handleChange}
          name="select"
          value={select}
        />
        <br />
        <TextBox
          name="firstName"
          value={firstName}
          onChange={this.handleChange}
        />
        <br />
        <TextArea name="message" value={message} onChange={this.handleChange} />
        <br />
        <RarioButtons
          name="radio"
          radio={radio}
          onChange={this.handleChange}
          radioButtonOptions={radioButtonOptions}
        />
        <br />
        <input
          type="checkbox"
          name="checkBox"
          checked={checkBox}
          onChange={this.handleCheckBoxChange}
        />
        {/*<CheckBoxes onChange={this.handleCheckBoxChange} />*/}
      </React.Fragment>
    );
  }
}

export default Form;
