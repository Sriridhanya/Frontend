import React, { useRef } from "react";
function UnControlledForm(){
    let nameRef = useRef();
        // logic for submit form
        function handleSubmit(e){
            e.preventDefault();
            alert("username:"+nameRef.current.value);
        }
        return(
            <div>
                <h1>UnControlled Form</h1>
                {/* <h2>{useRef.current.value}</h2> */}
                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">UserName: </label>
                    <input type="text"  id= "name" placeholder="Enter user name" ref={nameRef}/>
                    <br/>
                    <button type="Submit">Click</button>
                </form>
            </div>
        )
}
export default UnControlledForm;