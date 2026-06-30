import React from 'react'

function Header({totalUser}) {
  return (
    <div>
        <h3>this header section</h3>
        <h5>total Live users ={totalUser.length}</h5>
    </div>
  )
}

export default Header