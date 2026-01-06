// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// const initialState={items:[],error:null,status:"idle"};

// export const fetchData=createAsyncThunk('posts/fetchData',async()=>{
//     const res=await fetch('https://jsonplaceholder.typicode.com/posts')


//     if (!res.ok)throw new Error("NetWorkError")
//         return await res.json()
// })


// const postSlice=createSlice({
//     name:"posts",
//     initialState,
//     reducers:{},
//     extraReducers:(builder)=>{
//         builder.addCase(fetchData.pending,(state)=>{


//             state.status="loading"
            
//         }).addCase(fetchData,fulfilled,(state,action)=>{
// state.status="success",
// state.items=
//         })
//     }
// })