import React, { useState } from "react";

function LoginButton(){
    let [isLogined,setIsLogined]=useState(false);
    let message;
    if(isLogined){
        message="Welcome to the user page";
    }else{
        message="Login first!";
    }
    return(
        <div>
            <h1>{message}</h1>
            <button onClick={()=>setIsLogined(!isLogined)}>{isLogined ? "Logout":"login"} </button>
        </div>
    )
}
export default LoginButton;
export function HideMessage(){
    let[hideMessage,setHideMessage]=useState(false);
    return(
        <div>
            <h2>Short-circuit condition rendering</h2>
            {hideMessage && <p>Hello SKCET Students</p>}
            <button onClick={()=>setHideMessage(!hideMessage)}>
                {hideMessage ? "Hide Message":"Show Message"}
            </button>
        </div>
    )
}