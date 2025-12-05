
// import Welcome from "./components/Welcome";
// import Message from "./components/Message";
// import UserCard from "./components/UserCard";


// import MyButton from "./components/MyButton";

// import UserList from "./components/UserList";

import Greeting from "./components/Greeting";

function App(props) {

  
  function handleClick() {
    alert("Button Clicked!");
  }


  const users = [
    { name: "Ahmad", age: 21 },
    { name: "Ali", age: 25 },
    { name: "Sara", age: 19 }
  ];


  return (

    // Previous content commented out
    /*

    <div>
        <h1>GOT - {props.x} Main Characters</h1>

        <Welcome name="Ahmad" />
        <Message text="Winter is coming!" />

        <UserCard username="jon_snow" age={25} />
        <UserCard username="arya_stark" age={18} />
        <UserCard username="sansa_stark" age={22} />
    </div>

    */


    // Button component usage

    /*
    <div>
      <h1>Reusable Button Challenge</h1>

      <MyButton text="Click Me" color="skyblue" onClick={handleClick} />
      <MyButton text="Delete" color="red" onClick={ ()=>{ alert("Deleted!")} } /> 

    </div>  
    */



    // Render a list of users (using props)
    /*
    <div>
      <h1>List Rendering Challenge</h1>
      <UserList users={users} />
    </div>
    */



    // Conditional Rendering Challenge

    <div>

      <h1>Conditional Rendering Challenge</h1>
      <Greeting isLoggedIn={true} />
      <Greeting isLoggedIn={false} /> 
    </div>

  );
}

export default App;
