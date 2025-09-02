import React from "react";
import sprofile from '../components/satish.jpg';

function Avatar({width= 40, height = 40}){
    return(
        <img className="profile" src={sprofile} width={width} height={height} alt="Avatar" />
    );

}

export default Avatar;