import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    let [username,setUsername] = useState("");
    let [password,setPassword] = useState("");
    let navigate = useNavigate();

    function handleSubmit(e){
        e.preventDefault();
        if(username== ""|| password==""){
            alert("Enter the fields");
        }
        navigate('/home');
        setUsername("");
        setPassword("");
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" value={username} placeholder="enter username" onChange={(e)=>setUsername(e.target.value)}/>
                <br/>
                <br/>
                <input type="password" value={password} placeholder="enter password" onChange={(e)=>setPassword(e.target.value)}/>
                <br/>
                <button type="submit">Login</button>
            </form>
        </div>
    )
}
export default Login;