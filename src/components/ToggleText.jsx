
import { useState } from "react"; 

function ToggleText () { 

   const [visible, setVisible] = useState(true); 

   return (
      <div>
         <button 
            style={{ height: "30px", width: "60px", backgroundColor: "lightblue", border: "none", borderRadius: "5px", cursor: "pointer" }}
            onClick={ ()=>{ setVisible(!visible) } }>
            { visible ? "Hide" : "Show" }
         </button>

         {visible && <p>Today is December 11, 2025.</p> } {/* Conditional rendering */}
      </div>
   ); 
}

export default ToggleText; 