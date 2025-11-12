import React from "react";

function BasicEnvironment(){
    let myName=process.env.REACT_APP_MYNAME;
    let age=process.env.REACT_APP_MYAGE;
    
    return(
        <div>
            <h1>Basic Environment</h1>
            <h2>{myName}</h2>
            <h2>{age}</h2>
            

        </div>
    )
}export default BasicEnvironment;