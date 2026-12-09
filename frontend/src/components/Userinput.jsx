import React from 'react'
import {useState, useEffect} from 'react'

const Userinput = () => {
    const[Name,SetName]=useState("");
    useEffect(()=>{
        console.log(" changing Name");
    },[Name])
  return (
    <div>
        <h4>User Input</h4>
        <input type="text" value={Name} onChange={(t)=>{SetName(t.target.value)}}/>
    </div>
  )
}

export default Userinput