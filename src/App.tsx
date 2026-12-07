import React, { useState, ChangeEvent } from 'react';
import './App.css';
import Greeting from './components/Greeting';
import Counter from './components/Counter';

// Page that shows the 2 converted components
function App() {
  // useState<string>: the name is always a string
  // (TypeScript could guess it from "Arthur", I wrote it to be clear)
  const [name, setName] = useState<string>('Arthur');

  // the event of an input is a ChangeEvent on an HTMLInputElement,
  // so TypeScript knows that e.target.value is a string
  const handleNameChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setName(e.target.value);
  };

  return (
    <main className="page">
      <header className="header">
        <h1>React + TypeScript</h1>
        <p>Two components converted from JavaScript to TypeScript</p>
      </header>

      <section className="block">
        <h2>
          <span className="number">01</span> Greeting
        </h2>
        <p className="note">
          A function component. Its props are typed with an interface: <code>name: string</code>.
        </p>
        <label htmlFor="name">Name</label>
        <input id="name" value={name} onChange={handleNameChange} />
        {/* if name is empty, we still pass a string */}
        <Greeting name={name.trim() || 'stranger'} />
      </section>

      <section className="block">
        <h2>
          <span className="number">02</span> Counter
        </h2>
        <p className="note">
          A class component. The state is typed with <code>Component&lt;{'{}'}, CounterState&gt;</code>.
        </p>
        <Counter />
      </section>
    </main>
  );
}

export default App;
