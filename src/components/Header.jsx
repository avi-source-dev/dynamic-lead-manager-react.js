import React from 'react'

function Header({totalUser}) {
  return (
    <div>
        <h3>this header section 
            <h5>total Live users ={totalUser.length}</h5>
        </h3>
        
    </div>
  )
}

export default Header