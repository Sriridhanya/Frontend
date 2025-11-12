import React, {useState } from "react";

function SignUpForm(){
    let[formData,setFormData]=useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    })
    // handle error
    let[errors,setErrors]=useState({});
    // to see the data in UI
    let[submitData,setSubmitData]= useState(null);

    // logic for handleChange
    function handleChange(e){
        
        let {name,value}=e.target;
        console.log(name,value);
        setFormData((prevState)=>({
            ...prevState,
            [name]:value
        }))
    }

    function handleSubmit(e){
        e.preventDefault();
        let{name,email,password,confirmPassword} =formData;
        let newError={};
        // condition for checking error
        if(!name) newError.name="Name is required";
        if(!email) newError.email="email is required";
        else if(!email.includes("@")) newError.email ="Email is inCorrect";
        if(!password) newError.password="Password is required";
        if(!confirmPassword) newError.confirmPassword="Password is required";
        else if (password!== confirmPassword)
            newError.confirmPassword="Password is incorrect";

        if(Object.keys(newError).length>0){
            setErrors(newError);
            return
        }
        setErrors({});
        setSubmitData(formData);
        setFormData=({
            name:"",
            email:"",
            password:"",
            confirmPassword:""
        })
    }
        return(
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">UserName: </label>
                <input type="text" name="name " id="username" placeholder="enter UserName" value={formData.name} onChange={handleChange}/>
                <br/>
                {errors.name && <p style={{color:"red"}}>{errors.name}</p>}
                <label htmlFor="email">Email: </label>
                <input type="email" name="email " id="email" placeholder="enter User Email" value={formData.email} onChange={handleChange}/>
                <br/>
                {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
                <label htmlFor="pass">Password: </label>
                <input type="pass" name="password " id="pass" placeholder="enter User Password" value={formData.password} onChange={handleChange}/>
                <br/>
                {errors.password && <p style={{color:"red"}}>{errors.password}</p>}
                <label htmlFor="confirm"> Confirm Password: </label>
                <input type="pass" name="confirm Password " id="Confirm" placeholder="enter confirm Password" value={formData.confirmPassword} onChange={handleChange}/>
                <br/>
                {errors.password && <p style={{color:"red"}}>{errors.confirmPassword}</p>}
                <button type="submit">Sign Up </button>
            </form>
            {
                submitData && (
                     <div>
                        <h1>User Data</h1>
                        <h3>UserName: {submitData.name}</h3>
                        <h4>Email: {submitData.email}</h4>
                        <h5>Password: {submitData.password}</h5>
                    </div>
                )
            }
        </div>
    )
}export default SignUpForm;