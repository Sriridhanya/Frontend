import React, { useContext } from "react";
import Teacher from "./Teacher";
import messageContext from "../Context/MessageContext";

function Principal(){
    let message=useContext(messageContext);
    return(
        <div>
            <h1>Principal Component</h1>
            <h2>{message}</h2>
        </div>
    )
}
export default Principal;