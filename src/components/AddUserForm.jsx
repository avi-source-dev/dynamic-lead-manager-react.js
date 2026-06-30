import React, { useState } from 'react'
import UserList from './UserList'

function AddUserForm({frist}) {
    const[name, setName] = useState("")
    const[num,setNum] = useState("")

 function addHandler(){
    frist(name,num)
    setName("")
    setNum("")
 }

  return (
    <div>
        <div>
        <input type='text' placeholder='Enter your name' value={name} onChange={(e)=>setName(e.target.value)}/>
        <input type='number' placeholder='Enter your Mobile No.' value={num} onChange={(e)=>setNum(e.target.value)}/>
        <button onClick={addHandler}>+Add User</button>
        </div>
       
    </div>

  )
}

export default AddUserForm