import React, {useState} from "react";
import Timepage from "./Time";
import Eventsec from "./eventsPage";

function Counterpage(){
    const [count, setCount] = useState(0);
       function incrase(){
    setCount (count + 1);
}
    function decrase(){
         if (count > 0) {
    setCount (count - 1);
         }
}
    return(
    <div className ="Count-Section">
        <Timepage />
        <div className="counterpage">
            <h3>{count}</h3>
                        <button onClick={decrase}> - </button>
            <button onClick={incrase}> + </button>

        </div>

        <Eventsec />
    </div>
    )}



export default Counterpage;