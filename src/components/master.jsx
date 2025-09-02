import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Home from "./Home";
import About from "./About";
import Contactpage from "./Contactpage";
import Login from "./login";

var isLoggedIn = false;

function Master(){
return ( 
        isLoggedIn === false ? 

    <div className="maindiv">
        <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contactpage" element={<Contactpage />} />
        <Route path="/Login" element={<Login />} />
        </Routes>
    </div> 
    :
        <div className="maindiv">
        <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contactpage" element={<Contactpage />} />
        <Route path="/Login" element={<Login />} />
        </Routes>
    </div> 
);

}

export default Master;