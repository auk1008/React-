import { useState } from "react";



function InputText() {

   const [name, setName] = useState(""); 

   return (
      <>
         <h1>Two way binding</h1>
         <div style= {{ margin: "20px" }}>
            <input 
               type="text"
               placeholder="Enter your name"
               onChange={ (e)=> setName(e.target.value) } 
            />

            <p>Your name: {name}</p>
         </div>   
      </>
   ); 
}


export default InputText;