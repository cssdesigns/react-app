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
        <Link to="/Counterpage">Counter Page</Link>
        <Link to="/ReactForms">Form</Link>
        <Link to="/ReactFormsTwo">Form</Link>
      </nav> 
  );

}

export default NavSec;

