import React, { useState } from "react";
import withCounter from "../HOC/withCounter";

function ClickCounter({count,handleIncrement}){
    return (
        <div>
            <h1>Click Conter App</h1>
            <h2>count:{count}</h2>
            <button onClick={handleIncrement}>Increment</button>

        </div>
    )
}
export default withCounter(ClickCounter);