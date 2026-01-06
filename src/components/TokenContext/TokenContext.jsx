

import { createContext, useState } from "react";
export let TokenContext=createContext()

export default function TokenContextProvider(props){
let [Token,setToken]=useState(localStorage.getItem("token"));
return<TokenContext.Provider value={{Token,setToken}}>
    {props.children}
</TokenContext.Provider>
}