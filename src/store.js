
// import { ConfigureStore } from '@reduxjs/toolkit';
import { configureStore } from '@reduxjs/toolkit'
import asmaa from './components/Slice/CounterSlice'
import cart from './components/Slice/CartSlice'
export const stor=configureStore({
 reducer:{
    //stor
counter:asmaa,
cart:cart
 }
})