import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'

const Error = () => {
    const error = useRouteError();
    const navigate = useNavigate();
  return (
    <div>
        <h2>An Error Occur</h2>
        <p>{error.message}</p>
        <button onClick={()=>navigate('/')}>Go Back To Home</button>
    </div>
  )
}

export default Error