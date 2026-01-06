import React from 'react'

export default function Btn(props) {
    console.log(props);
  return (
    <>
    
    
    <button className='btn btn-danger'>
        {props.children}
        </button> 
       
    </>
  )
}
