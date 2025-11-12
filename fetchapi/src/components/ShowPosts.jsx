import React, { useEffect, useState } from "react";
import { getPosts } from "../services/postApi";


function ShowPosts(){
    let [userPosts,setUserPosts]= useState([]);
    let [error,setError]=useState(null);
    let [loading,setLoading]=useState(true);
    useEffect(()=>{
        let fetchData =async()=>{
            try{

                let data= await getPosts();
                setUserPosts(data);
            }catch(err){
                setError("Failed to get the data",err);
            }finally{
                setLoading(false);
            }
        }
        fetchData();
    })
    if(error){
        return(
            <p>{error}</p>
        )
    }

    if(loading){
        return(
            <p>Loading......</p>
        )
    }
    return(
        <div>
            <h1>Post Data</h1>
            <ul>
                {userPosts.map((userPost)=>(
                    <li key={userPost.id}>
                        <p>{userPost.title}</p>
                        <p>{userPost.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}export default ShowPosts;