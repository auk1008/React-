


import { useState } from "react";
import MyButton from "./MyButton";

function TodoInput() {

   const [task, setTask] = useState("");
   const [tasks, setTasks] = useState([]); 

   function handleSubmit () { 
      if (task === "") 
         return;

      console.log("New Task Added: ", task);
      setTasks([...tasks, task]);
      console.log("All Tasks: ", tasks);

      setTask("");
   }  

   return (
      <div> 
         <h2>Add a new task:</h2>

         {/* Task Input */}
         <div>
            <input
               height="50px"
               width="200px"
               type="text"
               placeholder="Enter task"
               onChange={ (e)=> { setTask(e.target.value )}} 
               value={task}           
            />
         </div>

         <MyButton onClick = { handleSubmit} />

      </div>
  );
}


export default TodoInput;