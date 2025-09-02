import React from "react";
import Logo from "./Logo";
import Avatar from "./avatar";
import NavSec from "./Nav";

function Header(){
    return(
        <div className="header">
            <Logo />
            <NavSec />
            <Avatar />
  
        </div>
    );

}
export default Header;