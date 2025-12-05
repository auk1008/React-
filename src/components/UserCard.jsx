
function UserCard (props) {   
   return (
      <div style={{ 
         border: "2px solid black",
         padding: "10px", 
         margin: "10px",
       }}>
         <h3>{props.username}</h3>
         <p>Age: {props.age}</p>
      </div>
   ); 
}

export default UserCard;