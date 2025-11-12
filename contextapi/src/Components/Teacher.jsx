import React from "react";
import Monitor from "./Monitor";

function Teacher({message}){
    return(
        <div>
            <h1>Teacher Component</h1>
            <Monitor message ={message}/>
        </div>
    )
}
export default Teacher;