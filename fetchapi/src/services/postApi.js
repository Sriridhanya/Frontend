let Base_Url="https://jsonplaceholder.typicode.com/posts";

// get request

export const getPosts = async()=>{
    try{
    let response=await fetch(Base_Url,{
        method:"GET"
    });

// convert the meta data into full data and also convert json data into a JS object
let data = await response.json();
return data;
}catch(error){
    console.log("error from api,"+ error);
    throw error;
}
}

// post req

export let sendPosts = async(formData)=>{
    try{
        let response = await fetch(Base_Url,{
            method:"POST",
            header:{
                "Content-Type": "application/json"
            },
            body:JSON.stringify(formData)
        })
        let data = await response.json();
        return data;
        }catch(error){
        console.log("Failed to send the data",error);
        throw error;
    }
}