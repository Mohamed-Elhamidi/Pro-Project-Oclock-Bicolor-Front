import React from 'react'
import { Link } from 'react-router-dom'

function Error() {
  return (
    <h1 className='text-white'><Link to={'/auth'} >"you need to login first"</Link></h1>

  )
}

export default Error