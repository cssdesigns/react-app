import React, {useState} from "react";


function ReactForm(){

    const [name, setName] = useState("");
    const [headingText, setHeading] = useState();

    function handleChange(event){
        setName(event.target.value);
    }
    function handleClick(){
        setHeading(name);
        event.preventDefault();
    }

return(

    <div className="Count-Section reactForm">
    <h1>Hello {headingText}</h1>
    <form onSubmit={handleClick}>
    <input type="text" onChange={handleChange} placeholder="What is your Name" value={name} />
    <button >Submit</button>
    </form>
    </div>
)



}

export default ReactForm;