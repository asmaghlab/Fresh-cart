import { createSlice } from "@reduxjs/toolkit";
const initialState=5;
const cartSlice=createSlice({
    name:"CartCount",
    initialState,
    reducers:{
        increase(state){
            state.value+=1
        },
        decrease(state){
            state.value-=1
        },
        increaseByvalue(state,action){
            state.value+=action.payload
        },
    },
})
export default cartSlice.reducer;
export const{increase,decrease,increaseByvalue}=cartSlice.actions