import React, { useState } from 'react'

export default function Theme() {

   
    const [isligh, setIslight]=useState(true);

    const toggleTheme =()=>{
        setIslight(!isligh);
    }

   
  return (
    <div  style={{
        backgroundColor: isligh ? "black" : "white",
        height: "100vh",
      }} >
      <h1 style={{color:isligh?"white":"black"}}>Welcome to react </h1>
      <button onClick={toggleTheme}>change Theme</button>
    </div>
  )
}
