import React from "react";
import Student from "./Student";

function Monitor({message}){
    return(
        <div>
            <h1>Monitor Component</h1>
            <Student message ={message}/>
        </div>
    )
}
export default Monitor;