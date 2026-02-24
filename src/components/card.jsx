import React from "react";
import Productimg from "./productImg";
import Avatar from "./avatar";

function Card(item){
  let card = item.data;
  //console.log(card);
    return(
      <div className="card-master">
        <div className="person-name">{card.id} {card.name}</div>
        <Productimg img={card.imgURL} />
        <div className="person-phone">Phone - {card.phone}</div>
        <div className="person-email">Email - {card.email}</div>
      </div>  

    );
}



export default Card;


