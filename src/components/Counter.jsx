import { useState } from "react";


function Counter () {   

   const [count, setCount] = useState(0); 

   function increment () { 
      setCount (count + 1); 
   }


   function decrement () { 
      setCount (count - 1); 
   }

   return (
      <div style={{ margin: "20px" }}>
         <h2>Counter: {count}</h2>

         <button onClick={increment}> + </button>
         <button onClick={decrement}> - </button>
      </div>
   )

}


export default Counter; 