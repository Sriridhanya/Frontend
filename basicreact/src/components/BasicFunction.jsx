import React from "react";

function BasicFunction(){
    let a=10;
    let name="Ridhu";
    let arr=[20,30,40,50];
    let obj = {
        name:"Ridhu",
        age:18,
        location:"coimbatore",
        designation:"Student"
    }

    return (
        <div>
            <h1>I am functional Component</h1>
            <h2>My number is : {a}</h2>
            <h3>My name is : {name}</h3>
            <h3>My arr value is : {arr[1]}</h3>
            <h3>My location is : {obj.location}</h3>
            <h4>List of array</h4>
            <ul>
                {
                    arr.map((item,index)=>(
                        <li key={index}>{item}</li>
                    ))
                }
            </ul>
            <h4> List of Object</h4>
            <ul>
                {
                    Object.keys(obj).map((Key)=>(
                        <li key={Key}>{obj[Key]}</li>
                    ))
                }
            </ul>
        </div>
    )
}
export default BasicFunction;