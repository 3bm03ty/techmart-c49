
import { configureStore } from "@reduxjs/toolkit"
import { counterReducer } from "./slices/counterSlice"
import { productsReducer } from "./slices/productsSlice"



// Store does not have a valid reducer.
export const store = configureStore({
    reducer: {
        counter: counterReducer,
        products: productsReducer
    }
})



export type appState = ReturnType<typeof store.getState>

export type RootDispatch = typeof store.dispatch