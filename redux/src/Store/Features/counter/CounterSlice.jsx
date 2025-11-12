import { Decrement, Increment, Reset } from "../../../oldRedux/Action"
import {createSlice} from "@reduxjs/toolkit"

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    Increment: (state) => {

      state.value += 1
    },
    Decrement: (state) => {
      state.value -= 1
    },
    Reset:(state)=>{
        state.count=0
    }
  }
})
export const {Increment,Decrement,Reset} = counterSlice.actions;
export default counterSlice.reducer;