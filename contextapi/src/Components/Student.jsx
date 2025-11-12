import React, { useContext } from "react";
import messageContext from "../Context/MessageContext";

function Student(){
    let message=useContext(messageContext);
    return (
        <div>
            <h1>Student Component</h1>
            <h2 style={{color:"red", border:"2px solid black"}}>{message}</h2>
        </div>
    )
}
export default Student;