
/*

Focus on three core concepts:

  1.useState hook
  How to store and modify component data.

  2. Handling events
  onClick, onChange, input events.

  3. Two-way binding
  Connecting input fields to state for dynamic updates.

  4. Basic interaction patterns
  Counters, toggles, form handling.

These prepare you for Day 3: useEffect, fetching data, and side effects.

*/
 
// import Counter from "./components/Counter" 
// import ToggleText from "./components/ToggleText";
import InputText from "./components/InputText";
import TodoInput from "./components/TodoInput";


export default function App (props) { 
  return (
    <>
      <h1> Today tasks </h1>
      <ul>
        <li>useState Hooks</li>
        <li>Handling Events - onClick, onChange, input events</li>
        <li>Two way binding</li>
        <li>Basic interaction patterns</li>
      </ul>

      {/* <Counter />  */}
      {/* <ToggleText />  */}
      {/* <InputText /> */}
      <TodoInput />
    </>
  ); 
}

