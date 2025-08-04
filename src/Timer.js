import React from "react";

class Timer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      time: 0,
      timerInerval: null,
      isRunning: false,
    };
    this.startTimer = this.startTimer.bind(this);
    this.stopTimer = this.stopTimer.bind(this);
    this.resetTimer = this.resetTimer.bind(this);
  }

  componentDidMount() {
    const savedTime = localStorage.getItem("timerTime");
    if (savedTime) {
      this.setState({ time: parseInt(savedTime, 10) });
    }
    console.log("Timer component mounted");
  }

  componentDidUpdate() {
    localStorage.setItem("timerTime", this.state.time);
    console.log("Timer component updated");
  }

  componentWillUnmount() {
    this.timerInerval && clearInterval(this.timerInerval);
    localStorage.removeItem("timerTime");
    console.log("Timer component unmounted");
  }

  resetTimer() {
    this.setState({ time: 0, isRunning: false });
    this.timerInerval && clearInterval(this.timerInerval);
  }

  startTimer() {
    if (this.timerInerval) return;

    this.setState({ isRunning: true });

    this.timerInerval = setInterval(() => {
      this.setState((prevState) => ({
        time: prevState.time + 1,
      }));
    }, 1000);
  }

  stopTimer() {
    this.setState({ isRunning: false });
    this.timerInerval && clearInterval(this.timerInerval);
  }

  render() {
    console.log("Timer component rendered");

    return (
      <>
        <div>
          <h1>Timer Component</h1>
          <label>Time: {this.state.time} seconds</label>
          <br />
          {this.state.isRunning ? (
            <button onClick={() => this.stopTimer()}>Stop Timer</button>
          ) : (
            <button onClick={() => this.startTimer()}>Start Timer</button>
          )}
          <button onClick={() => this.resetTimer()}>Reset</button>
        </div>
        <div>
          <p>This is a simple timer component.</p>
        </div>
      </>
    );
  }
}

export default Timer;
