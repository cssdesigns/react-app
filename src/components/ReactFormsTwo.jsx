import React, {useState} from "react";


function ReactFormTwo(){

    const [fullName, setFullName] = useState({

        fName : "",
        lName : ""
    });

    // function handleChange(event){

    //     const newValue = event.target.value;
    //     const inputName = event.target.name;
    
    // setFullName( prevValue => {
    // if (inputName === "fName") {
    //     return{
    //         fName : newValue,
    //         lName : prevValue.lName
    //     };
    //  } else if (inputName === "lName"){
    //        return{
    //         fName : prevValue.fName,
    //         lName : newValue
    //        };
    //     }
    // })
    // }


    
    function handleChange(event){
        const {value, name} = event.target;
    
    setFullName( prevValue => {
    if (name === "fName") {
        return{
            fName : value,
            lName : prevValue.lName
        };
     } else if (name === "lName"){
           return{
            fName : prevValue.fName,
            lName : value
           };
        }
    })
    }
 
return(

    <div className="Count-Section reactForm">
    <h1>Hello {fullName.fName}{fullName.lName} </h1>
    <form>
    <input name="fName" onChange={handleChange} placeholder="What is your Name" value={fullName.fName} />
    <input name="lName" onChange={handleChange} placeholder="Second Name" value={fullName.lName} />
    <button>Submit</button>
</form>
    </div>
)



}

export default ReactFormTwo;