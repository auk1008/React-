

function UserList(props) { 
   return ( 
      <div>
         <h2>User List</h2>
         <ul>
            {props.users.map((user, index)=> (

               <li key={index}>
                  {user.name} --  {user.age} years old
               </li>
            ))}
         </ul>
      </div>
   );
}

export default UserList; 



