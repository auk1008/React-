

function MyButton(props) { 

   return (
      <button
         onClick={props.onClick}
         style={{
            background: props.color || "lightgray", 
            padding: "10px 20px", 
            border: "none", 
            margin: "5px", 
            cursor: "pointer"
         }}
      >
         {props.text || "Click Me"}
      </button>
   )
}

export default MyButton;