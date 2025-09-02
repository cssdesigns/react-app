import React from "react";
import Productimg from "./productImg";
import Avatar from "./avatar";

function Card(props){
    return(
      <div class="card-master">
        <div class="person-name">{props.id} {props.name}</div>
        <Productimg img={props.img} />
        <div class="person-phone">Phone - {props.phone}</div>
        <div class="person-email">Email - {props.email}</div>
      </div>  

    );
}

export default Card;


