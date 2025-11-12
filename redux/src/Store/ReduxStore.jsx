import { configureStore } from '@reduxjs/toolkit'
import counterSlice from './Features/counter/CounterSlice'

export const store = configureStore({
  reducer: {
    counter: counterSlice
  },
})