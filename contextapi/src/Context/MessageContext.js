import React, { createContext } from "react";

// Step 1 create a context
 const  messageContext= createContext();

 export const MessageProvider = (({children})=>{
    let message="Today you have exam , Please be ready!";
    return(
        <messageContext.Provider value={message}>
            {children}
        </messageContext.Provider>
    )
 })
//  export {MessageProvider};
 export default messageContext;