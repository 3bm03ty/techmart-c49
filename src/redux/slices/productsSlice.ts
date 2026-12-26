import { Product } from "@/interfaces/Product";
import { productsService } from "@/services/productsService";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


const initialState: {
    products: Product[],
    isLoading: boolean
    isError: boolean;
} = {
    products: [],
    isLoading: false,
    isError: false,
}


export const getAllProducts = createAsyncThunk("products/getAllProducts", async () => {
    const products = await productsService.getProducts()
    return products;
})



export const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {},
    extraReducers: function (builder) {
        builder
            .addCase(getAllProducts.pending, (state) => {
                console.log("Pending");
                state.isLoading = true;
                state.isError = false;
            })
            .addCase(getAllProducts.fulfilled, (state, action) => {
                console.log("Fulfilled");
                state.products = action.payload
                state.isLoading = false;
                state.isError = false;

            })
            .addCase(getAllProducts.rejected, (state) => {
                console.log("Rejected");
                state.isLoading = false;
                state.isError = true;
            })
    },
})


export const productsReducer = productsSlice.reducer



