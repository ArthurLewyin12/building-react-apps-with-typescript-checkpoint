// Code 01 converted to TypeScript
//
// What changed compared to the JavaScript version:
// 1. The file is renamed from Greeting.js to Greeting.tsx
//    (.tsx and not .ts because the file contains JSX).
// 2. I created an interface, GreetingProps, that describes the props of the component:
//    here only "name", which has to be a string.
// 3. The props are typed with this interface in the parameters of the function:
//    ({ name }: GreetingProps). Now TypeScript shows an error if we forget the name
//    (<Greeting />) or if we give it a number (<Greeting name={42} />).
// 4. I didn't write the return type: TypeScript finds by itself that the function returns JSX.

import React from 'react';

// The "contract" of the component: the props it needs and their types
interface GreetingProps {
  name: string;
}

const Greeting = ({ name }: GreetingProps) => {
  return <div className="greeting">Hello, {name}!</div>;
};

export default Greeting;
