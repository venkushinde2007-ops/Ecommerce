import React from 'react'
import { useNavigate } from 'react-router-dom'
function Button() {
    const navigate=useNavigate()
  return (
<button onClick={() => navigate(-1) || navigate("/home")}>
 ⬅️ Back
</button>
  )
}

export default Button
