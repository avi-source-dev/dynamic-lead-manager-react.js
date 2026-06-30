import React from 'react'
import { useState } from 'react'
import AddUserForm from './components/AddUserForm'
import UserList from './components/UserList'
import Header from './components/Header'

function App() {
      const[addUser, setAddUser] = useState([
        {
            name: "avinash" , num: 946082190
        },
        {
            name:"dheeraj" , num:9460004210
        }
])

 function newaddHandler(name,num){
        const user ={
            name,
            num
        }
        setAddUser([...addUser, user])
        
    }

  return (
    <div>
      <Header totalUser ={addUser}/>
      <AddUserForm frist ={newaddHandler}/>
      <UserList users ={addUser}/>
   
    </div>
  )
}

export default App