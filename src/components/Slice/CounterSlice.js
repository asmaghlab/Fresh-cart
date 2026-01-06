import { createSlice } from "@reduxjs/toolkit";
const initialState={value:0};
const CounterSlice=createSlice({
    name:"Counter",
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
        }
        

    }
})

export default CounterSlice.reducer;
export const{increase,decrease,increaseByvalue}=CounterSlice.actions