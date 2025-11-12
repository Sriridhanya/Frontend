import React, { useState } from "react";

function CounterAppFunc(){
    let [count,setCount] =useState(0);
    function handleIncrement(){
        // setCount(count+1);
        setCount((prev)=>prev+1);
        setCount((prev)=>prev+1);
    }
    function handleDecrement(){
        // setCount(count-1);
        setCount((prev)=>prev-1);
        setCount((prev)=>prev-1);
    }
    return (
        <div>
            <h1>Functional Counter App</h1>
            <h2>Count:{count}</h2>
            <button onClick={handleIncrement}>Increase</button>
            <button onClick={handleDecrement}>Decrease</button>

        </div>
    )
}export default CounterAppFunc;