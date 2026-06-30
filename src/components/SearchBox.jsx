import React from 'react'

function SearchBox({search ,setSearch}) {
  return (
    <div>SearchBox: 
          <input type='text' placeholder='search Live user'  value={search} onChange={(e)=>setSearch(e.target.value)}/>

         
    </div>
  )
}

export default SearchBox