import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function College(){
    return(
        <div>
            <h1>Welcome to College page !!</h1>
            <nav>
                <NavLink  
                to='details'
                style={({isActive})=>({
                    color: isActive ? "blue":"red",
                    fontWeight: isActive ?"normal":"bold",
                    textDecoration: isActive ? "underline":"none"
                })}
                >
                    Details
                </NavLink>
                <NavLink  
                to='department'
                style={({isActive})=>({
                    color: isActive ? "blue":"green",
                    fontWeight: isActive ?"normal":"bold",
                    textDecoration: isActive ? "underline":"none"
                })}
                >
                    Department
                </NavLink>
                <NavLink  
                to='student'
                style={({isActive})=>({
                    color: isActive ? "blue":"pink",
                    fontWeight: isActive ?"normal":"bold",
                    textDecoration: isActive ? "underline":"none"
                })}
                >
                    Student
                </NavLink>
            </nav>
            <Outlet/>
        </div>
    )
}
export default College;