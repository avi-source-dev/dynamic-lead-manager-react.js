
import React from 'react'

function UserList({users , search}) {
      const filterUser = users.filter((user)=>
    user.name.toLowerCase().includes(search.toLowerCase()))
   
  return (
    <div>
        <h4>User List:--</h4>
         {
          filterUser.map((item,index)=>(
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