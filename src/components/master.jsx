import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Home from "./Home";
import About from "./About";
import Contactpage from "./Contactpage";
import Login from "./login";
import Counterpage from "./Counterpage";
import ReactForm from "./ReactForms";
import ReactFormTwo from "./ReactFormsTwo";

var isLoggedIn = true;

function Master(){
return ( 

    <div className="maindiv">
        <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contactpage" element={<Contactpage />} />
        { isLoggedIn ? <Route path="/Login" element={<Login />} /> : null}
        <Route path="/CounterPage" element={<Counterpage />} />
        <Route path="/ReactForms" element={<ReactForm />} />
         <Route path="/ReactFormsTwo" element={<ReactFormTwo />} />
        </Routes>
    </div> 
    

);

}

export default Master;