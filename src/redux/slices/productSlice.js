import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


//actionn with asynchronus function call
 export const getAllproducts = createAsyncThunk('products/getAllproducts',async()=>{
    const result = await axios.get("https://dummyjson.com/products")
    // console.log(result.data.products);
    return result.data.products
    
})

const productSlice = createSlice({
    name :'products',
    initialState:{
        allProducts:[],
        loading : true,
        error:""
    },
    reducers:{
        //action are synchronus 
    },
    extraReducers:(builder)=>{
        builder.addCase(getAllproducts.fulfilled,(state,action)=>{
            state.allProducts = action.payload
            state.loading =false
            state.error=""
        })

           builder.addCase(getAllproducts.pending,(state,action)=>{
            state.allProducts = []
            state.loading = true
            state.error=""
        })

           builder.addCase(getAllproducts.rejected,(state,action)=>{
            state.allProducts = []
            state.loading =false
            state.error="Somthing went wrong !!! API call failed..."
        })
        
    }
})


export default productSlice.reducer