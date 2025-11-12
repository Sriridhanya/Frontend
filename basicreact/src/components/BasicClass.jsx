import React, { Component } from "react";
class BasicClass extends Component{
    constructor(props){
        super(props)
    }
    render(){
        return(
            <div>
                <h1>This is a Class Component</h1>
                <h1>My name is :{this.props.name}</h1>
            </div>
        )
    }

}

export default BasicClass;

export class HelperComponent extends Component{
    constructor({props}){
        super({props})
    }
    render(){
        return (
            <div>
                <h1> This is the Helper class Component.</h1>
                <h2>location:{this.props.location}</h2>
                <h2>occupation: {this.props.occupation}</h2>
            </div>
        )
    }
}