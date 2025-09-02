import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

var isLoggedIn = false;

function NavSec(){
    return(
      
      <nav>
        <Link to="/Home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contactpage">Contact</Link>
        {!isLoggedIn ? <Link to="/Login">Login</Link>: null }
      </nav> 
  );

}

export default NavSec;

