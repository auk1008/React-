

function Greeting (props) { 
   return ( 
      <div>
         {props.isLoggedIn ? 
            (
               <h3>Welcome Back User</h3>
            ) : 
            (
               <h3>Please log in to continue.</h3>
            )
         }
      </div>
   ); 
}


export default Greeting; 