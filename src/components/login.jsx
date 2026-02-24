import React from "react";
import Input from "./Inputs";

var isRegistered = true;

function Login(){
    return(

    <div className="loginpage">
    {!isRegistered ? <h3>Welcome to Signup Page</h3> : <h3>Welcome to Login Page</h3> }
    <label>User Name</label><br/>
    <input type="text" className="userenter" placeholder="User Name"/><br/>
    <label>Password</label><br/>
    <input type="password" className="userenter" placeholder="Enter Password"/><br/>
    {!isRegistered  && <div><label>Confirm Password</label> <input type="password" className="userenter" placeholder="Confirm Password"/></div>}
    <button type="submit" >{!isRegistered ? "Register" :"Login"  } </button>
    

    </div>

    )


};


export default Login;