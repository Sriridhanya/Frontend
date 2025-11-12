import React, { useState } from "react";

function ControlForm(){
    let [name,setName] =useState("");
    // logic for submit form
    function handleSubmit(e){
        e.preventDefault();
        alert("username:"+name);
    }
    function handleChange(e){
        console.log(e.target.value);
        setName(e.target.value);
    }
    return(
        <div>
            <h1>Controlled Form</h1>
            <h2>{name}</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">UserName: </label>
                <input type="text"  id= "name" placeholder="Enter user name" value={name} onChange={handleChange}/>
                <br/>
                <button type="Submit">Click</button>
            </form>
        </div>
    )
}export default ControlForm;