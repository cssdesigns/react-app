import React, { useState } from 'react';
import Card from "./card";
import ProductInfo from "./productInfo";

function Home(){
return(
    
<div>
    <div className="pro-card">
    {ProductInfo.map( personInfo => (
        <Card 
            data = {personInfo}
            key={personInfo.id}
        />
    ))}

    </div>
</div>
)};

export default Home;