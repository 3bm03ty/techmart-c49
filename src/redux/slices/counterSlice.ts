import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    counter: 0
}


const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: function (state) {
            state.counter++;
        },
        decrement: function (state) {
            state.counter--;
        },
        incrementByAmount: function (state, action) {
            state.counter += action.payload
        }
    }
})



export const counterReducer = counterSlice.reducer

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
