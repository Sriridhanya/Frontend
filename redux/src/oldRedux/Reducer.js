// logic for reducer function
// step-1 initialState

let initialState={
    count:0
}
// step-2 logic for counter reducer 
const CounterReducer=(state=initialState,action)=>{
    switch(action.type){
        case "increment":
            return {count:state.count+1};
        case "decrement":
            return {count:state.count-1};
        case "reset":
            return {count:0};
        default:
            return state;
    }
}
export default CounterReducer;