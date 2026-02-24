import React, {use, useState} from "react";


function Timepage(){
const now = new Date().toLocaleTimeString();
const[time, setTime] = useState(now);

function updateTime(){
    const newTime = new Date().toLocaleTimeString();
setTime(newTime);

}
setInterval(updateTime, 1000);

return( <div className="Time">
<h1>{time}</h1>
<button onClick={updateTime}>Get Now</button>
</div> 
)}

export default Timepage;