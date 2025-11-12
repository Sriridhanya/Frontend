import React from "react";

function Greeting({name,user,newArr=[]}){
    return(
        <div>
            <h1>my name is : {name}</h1>
            <h2>my age is : {user.age}</h2>
            <h2>my location is : {user.location}</h2>
            <ul>
                {
                    newArr.map((item,index)=>(
                        <li Key={index}>{item}</li>
                    ))
                }
            </ul>
        </div>
    )
}
export default Greeting;