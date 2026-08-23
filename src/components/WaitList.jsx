import React, { useState } from 'react'

export default function WaitList() {
    const [guest, setGuest]=useState([]);
    const [name, setName]=useState("");

    const handleChange =(event)=>{
        setName(event.target.value);
       
    }
    const submit =()=>{
        if (guest.length<5) {
            
            setGuest([...guest,name])
             setName("")
        }

    }
  return (
    <div>
<input value={name} onChange={handleChange} type="text" />
<button  onClick={submit}>Add</button>
<ul>
        {
        guest.map((g,index)=>(
                  <li key={index}>{g}</li>
        
        ))
        }
    {
       guest.length==5&& <p>waitlist is full</p>
    }
</ul>

    </div>
  )
}
