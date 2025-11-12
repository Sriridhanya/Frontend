import React, { useState } from "react";
import { sendPosts } from "../services/postApi";

function SendPosts (){
    let [formData,setFormData]=useState({
        title:"",
        body:""
    })
    let [message,setMessage]= useState(null);

    function handleChange(e){
        let{name,value}=e.target
        setFormData({
            ...formData,
            [name]:value
        })
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try{
            await sendPosts(formData)
            setMessage("data sent successfully")
        }catch(err){
            setMessage("failed to send data");
            throw err;
        }
        setFormData({
            title:"",
            body:""
        })
    }
    
    return(
        <div>
            <h1>Send Data</h1>
            <form onSubmit={handleSubmit}>
                <input type=" text" name="title" value={formData.title} onChange={handleChange} />
                <br/>
                <br/>
                <textarea rows={5} cols={3}
                name="body" value={formData.body} onChange={handleChange}
                />
                <br/>
                <br/>
                <button type="submit">Send</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    )
}export default SendPosts;