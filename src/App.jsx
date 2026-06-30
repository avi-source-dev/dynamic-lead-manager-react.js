import React from 'react'
import { useState } from 'react'
import AddUserForm from './components/AddUserForm'
import UserList from './components/UserList'
import Header from './components/Header'
import SearchBox from './components/SearchBox'

function App() {
      const[addUser, setAddUser] = useState([
        {
            name: "avinash" , num: 946082190
        },
        {
            name:"dheeraj" , num:9460004210
        }
])
const[search, setSearch]= useState("")

 function newaddHandler(name,num){
        const user ={
            name,
            num
        }
        setAddUser([...addUser, user])
        
    }

  return (
    <div>
      <SearchBox search={search} setSearch={setSearch }/>
      <Header totalUser ={addUser}/>
      <AddUserForm frist ={newaddHandler}/>
      <UserList users ={addUser} search={search} setAddUser={setAddUser}/>
   
    </div>
  )
}

export default App