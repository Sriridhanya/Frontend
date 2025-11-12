import React,{ useState } from "react";

const withCounter =(WrappedComponent)=>{
    return(props)=>{
        const [count, setCount]=useState(0);
        const handleIncrement=()=>{
            setCount ((prevCount)=>prevCount+1)
        }
            return(
                <WrappedComponent count = {count} handleIncrement={handleIncrement}{...props}/>
            )
    }

}
export default withCounter;