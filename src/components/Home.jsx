import React from "react";
import Card from "./card";
import ProductInfo from "./productInfo";



function Home(){
    return(

<div class="pro-card">
    {ProductInfo.map( personInfo =>(
    <Card 
        id={personInfo.id}
        name={personInfo.name}
        img={personInfo.imgURL}
        phone={personInfo.phone}
        email={personInfo.email}
    />
    ))}
    </div>

    );
}

export default Home;