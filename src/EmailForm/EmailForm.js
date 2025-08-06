import React from "react";

class EmailForm extends React.Component {
  constructor() {
    super();
    this.state = {
      emailValue: "",
      isAgree: false,
    };
    this.ref = React.createRef();
  }

  henldeChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  henldeCeckBoxChange = (event) => {
    this.setState({ [event.target.name]: event.target.checked });
  };

  hendleButton = () => {
    if (
      !RegExp(/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm).test(
        this.state.emailValue
      )
    ) {
      alert("Not Valid Email!");
    } else if (this.state.isAgree === false) {
      alert("Alert! Agreement!");
    } else {
      alert("Welcome!");
      this.resetValues();
    }
  };

  resetValues = () => {
    this.setState({ emailValue: "", isAgree: false });
  };

  render() {
    const { emailValue, isAgree } = this.state;
    return (
      <>
        <input
          type="email"
          name="emailValue"
          value={emailValue}
          onChange={this.henldeChange}
          placeholder="email"
        />
        <br />
        <input
          type="checkbox"
          name="isAgree"
          checked={isAgree}
          onChange={this.henldeCeckBoxChange}
        />{" "}
        I agree
        <br />
        <button onClick={this.hendleButton}>Send</button>
      </>
    );
  }
}

export default EmailForm;
