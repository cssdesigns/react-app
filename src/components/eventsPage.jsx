import React,{useState} from "react";

function Eventsec(){

    const [EventHandle, UpdateHandle] = useState("Hello World");
    const [isMouseOver, setMouseOver] = useState(false);
  
    function HandleClick(){
        UpdateHandle("Submitted");
    }

     function HandleMouseOver(){
        setMouseOver(true);
    }
 function HandleMouseOut(){
        setMouseOver(false);
    }

return(

        <div className="commonpage">
        <h3>{EventHandle}</h3>
        <input type="text" className="userenter" placeholder="Enter Your Name"/><br/>
        {/* <button type="submit" onClick={HandleClick} >Submit</button> */}
        <button style={{ backgroundColor :  isMouseOver ? "black" : "White"}} onClick={HandleClick} onMouseOver={HandleMouseOver} onMouseOut={HandleMouseOut}  >Submit </button>
</div>

)}

export default Eventsec;