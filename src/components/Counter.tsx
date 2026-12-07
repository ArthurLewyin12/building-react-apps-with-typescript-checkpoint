// Code 02 converted to TypeScript
//
// What changed compared to the JavaScript version:
// 1. The file is renamed from Counter.js to Counter.tsx.
// 2. I created an interface, CounterState, for the state: count is a number.
// 3. Component is a generic class: Component<Props, State>. The counter has no props,
//    so the first type is an empty object ({}), and the second one is CounterState.
//    Like this, this.state.count is known as a number everywhere in the class.
// 4. The state property is typed too (state: CounterState = { count: 0 }).
//    If I write count: "0", TypeScript shows an error.
// 5. increment returns nothing, so its return type is void.
// 6. setState uses the previous state (prevState => ...) instead of this.state,
//    because the new value depends on the old one. prevState is typed automatically
//    as CounterState thanks to the generic.
// 7. Bug fixed from the original code: "return" was alone on its line, before the "(".
//    In JavaScript a line break after return ends the statement (automatic semicolon),
//    so render() returned undefined and nothing was shown. The "(" has to be on the
//    same line as return.

import React, { Component } from 'react';

// The type of the state of the counter
interface CounterState {
  count: number;
}

class Counter extends Component<{}, CounterState> {
  state: CounterState = {
    count: 0,
  };

  increment = (): void => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  render() {
    return (
      <div className="counter">
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
