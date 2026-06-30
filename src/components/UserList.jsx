
import React from 'react'

function UserList({users , search, setAddUser}) {
      const filterUser = users.filter((user)=>
    user.name.toLowerCase().includes(search.toLowerCase()))

      function delHandler(delIndex){
        setAddUser(filterUser.filter((_, inx)=> inx!= delIndex))
      }
   
  return (
    <div>
        <h4>User List:--</h4>
        {
            <ul>
                  {
          filterUser.map((item,index)=>(
            <div key={index}>
                <li>
                     <h1>{item.name}</h1>
                     <p>{item.num}</p>
                     <button onClick={()=>delHandler(index)}>delete</button>
                </li>
           
            </div>
        ))
         }

            </ul>
        }
       

    </div>
  )
}

export default UserList