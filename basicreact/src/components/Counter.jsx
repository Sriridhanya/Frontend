import React, { useState } from "react";

function Counter(){
    // let count=0;
    let [count,setCount]=useState(0);
    function handleClick(){
        setCount(count+1);
        console.log("Count value:",count)
    }
    function handleDecrement(){
        setCount(count-1);
    }
    return (
        <div>
            <h1>Counter App</h1>
            <h3>Count:{count} </h3>
            <button onClick={handleClick}>Increase Count</button>
            <button onClick={handleDecrement}>Decrease Count</button>
        </div>
    )
}
export default Counter;