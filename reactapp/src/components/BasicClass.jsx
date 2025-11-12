import React, {Component} from 'react';

class BasicClass extends Component{
    render(){
        let a =10;
        return(
            <div>
                <h1>welcome to class component</h1>
                <h2>value of a : {a}</h2>
            </div>
        )
    }
}

export default BasicClass;