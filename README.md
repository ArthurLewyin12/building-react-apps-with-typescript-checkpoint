# Building React Apps with TypeScript Checkpoint

This is my checkpoint for Building React Apps with TypeScript (System Design). The goal was to convert two React components from JavaScript to TypeScript: `Greeting`, a function component, and `Counter`, a class component. Each step is explained below and in the comments of the code.

## How to run it

```bash
npm install
npm start
```

Then open http://localhost:3000. The page shows the 2 components: you can change the name of the greeting and click the button of the counter.

To check the types without starting the app:

```bash
npx tsc --noEmit
```

## Step 0: Set up TypeScript in the project

- I started from a Create React App project, like my other React checkpoints
- I installed TypeScript and the types of React: `npm install typescript @types/react @types/react-dom @types/node @types/jest`
- I added a `tsconfig.json` with `"strict": true` (so TypeScript checks everything) and `"jsx": "react-jsx"`
- I added `src/react-app-env.d.ts`, which loads the types of react-scripts (for example to import `.css` files)
- I renamed the files: `.js` becomes `.tsx` when the file has JSX in it (`App.tsx`, `index.tsx`, the components) and `.ts` when it doesn't (`reportWebVitals.ts`)

## Code 01: Greeting

The JavaScript version:

```jsx
const Greeting = ({ name }) => {
  return <div>Hello, {name}!</div>;
};
```

The steps:

1. Rename `Greeting.js` to `Greeting.tsx`
2. Create an interface for the props. The component only needs `name`, and it's a string:

```tsx
interface GreetingProps {
  name: string;
}
```

3. Type the props in the parameters of the function with this interface:

```tsx
const Greeting = ({ name }: GreetingProps) => {
  return <div className="greeting">Hello, {name}!</div>;
};
```

Now if I write `<Greeting />` without a name, or `<Greeting name={42} />` with a number, TypeScript shows an error before the app even runs. I tested both:

```
error TS2741: Property 'name' is missing in type '{}' but required in type 'GreetingProps'.
error TS2322: Type 'number' is not assignable to type 'string'.
```

I didn't use `React.FC`. Typing the props directly is simpler, and the return type (JSX) is found by TypeScript by itself.

## Code 02: Counter

The JavaScript version:

```jsx
class Counter extends Component {
  state = { count: 0 };
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    return
    ( <div>...</div> );
  }
}
```

The steps:

1. Rename `Counter.js` to `Counter.tsx`
2. Create an interface for the state:

```tsx
interface CounterState {
  count: number;
}
```

3. Give the types to `Component`. It's a generic class, `Component<Props, State>`. The counter has no props, so the first type is `{}`:

```tsx
class Counter extends Component<{}, CounterState> {
```

4. Type the state property: `state: CounterState = { count: 0 };`
5. Give `increment` the return type `void`, because it returns nothing
6. Use the previous state in `setState`, because the new count depends on the old one. `prevState` is typed as `CounterState` automatically:

```tsx
increment = (): void => {
  this.setState((prevState) => ({ count: prevState.count + 1 }));
};
```

7. Fix a bug of the original code: `return` was alone on its line. In JavaScript, a line break right after `return` ends the statement, so `render()` returned `undefined` and nothing was displayed. The `(` has to be on the same line:

```tsx
render() {
  return (
    <div className="counter">
      <p>Count: {this.state.count}</p>
      <button onClick={this.increment}>Increment</button>
    </div>
  );
}
```

## The other files

- `src/App.tsx`: shows the 2 components. I added an input to change the name of the greeting, to use a typed state (`useState<string>`) and a typed event (`ChangeEvent<HTMLInputElement>`)
- `src/index.tsx`: `document.getElementById('root')` can return `null` for TypeScript, so I wrote `as HTMLElement` because I know the div exists
- `src/reportWebVitals.ts`: the parameter is typed with `ReportHandler` from web-vitals

## Note about the versions

react-scripts 5 officially expects TypeScript 4, but the types of React 19 need TypeScript 5. So `npm install` shows a peer dependency warning about TypeScript. It's only a warning: the app compiles and works with TypeScript 5.

## Design

- the Archivo Black font for the title and Archivo for the rest (Google Fonts)
- an off-white background, a thick line under the title and a dark blue for the button and the numbers
