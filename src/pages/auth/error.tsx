import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { RootStateI } from '../../store/CreateStore'

function Error() {
  const token = useSelector((state: RootStateI) => state.global.token)
  const navigate = useNavigate();

  //fixé bug refresh all pages to error (not token)
  useEffect(()=>{
    if(token){
    navigate(-1)
    }
  },[token])

  return (
    <h1 className='text-white'><Link to={'/auth'} >"you need to login first"</Link></h1>

  )
}

export default Error