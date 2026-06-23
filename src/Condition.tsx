function Condition(props) {

const welcomeMessage= <p className="text-3xl bg-fuchsia-300 text-red-700  p-2  text-center ">Welcome {props.username}</p>

const loginMessage=   <p className="text-3xl bg-red-700 text-white  p-2  text-center">Please login to continue!</p>

return (props.isLoggedIn ? welcomeMessage : loginMessage)
}

export default Condition;
