import React from "react";
import satish from '../components/react-logo.png';
//const imgURL = "./react-logo.png";
//console.log(satish);

function Logo({width= 50 , height= 50}){
    return(
        <img className="brandLogo"src={satish} width={width} height={height} alt="Logo" />
    )
}
 export default Logo;