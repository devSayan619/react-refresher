import { Component } from "react";

class ClassBasedComponents extends Component {
  state = {
    showTest: false,
    changeColor: false,
    count: 0,
  };

  // constructor(prop) {
  //   super(prop);

  //   this.state = {
  //     showTest: false,
  //   };
  // }

  handleClicked = () => {
    console.log("button clicked");
    const { showTest, changeColor } = this.state;

    this.setState({
      showTest: !showTest,
      changeColor: !changeColor,
    });
  };

  handleIncrease = () => {
    this.setState({
      ...this.state,
      count: this.state.count + 1,
    });
  };

  componentDidMount() {
    console.log("This will called first time");

    this.setState({
      showTest: !this.state.showTest,
      changeColor: !this.state.changeColor,
    });
  }

  componentDidUpdate(prevProps, prevState) {
    console.log(prevProps, prevState);
  }

  render() {
    const { showTest, changeColor, count } = this.state;
    return (
      <div>
        {showTest ? (
          <h4 style={{ color: changeColor ? "red" : "black" }}>
            it's a class based Component
          </h4>
        ) : null}

        <button onClick={this.handleClicked}>Toggle Text</button>
        <p>Counter value {count}</p>
        <button onClick={this.handleIncrease}>Increase Count by 1</button>
      </div>
    );
  }
}

export default ClassBasedComponents;
