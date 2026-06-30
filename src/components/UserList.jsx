
import React from 'react'

function UserList({users}) {
    
   
  return (
    <div>
        <h1>User List</h1>
         {
          users.map((item,index)=>(
            <div key={index}>
            <h1>{item.name}</h1>
            <p>{item.num}</p>
            </div>
        ))
    }

    </div>
  )
}

export default UserList