import React, { useState } from "react";
import withCounter from "../HOC/withCounter";

// import withCounter from "../HOC/withCounter";

function HoverCounter({count,handleIncrement}){
    return(
        <div>
            <h1>Hover Counter App</h1>
            <h2>Count:{count}</h2>
            <button onMouseOver={handleIncrement}>Increment</button>
        </div>
    )
}
export default withCounter(HoverCounter);