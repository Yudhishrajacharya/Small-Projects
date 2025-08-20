import React, { useContext } from 'react'
import { UserContext } from '../context/Context'
import { useNavigate, useParams } from 'react-router-dom'

const UserDetails = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  const {users} =useContext(UserContext)
  console.log(users[id]);

  return (
    <div>

      <h1 className='text-2xl text-red-300 font-bold' >{users[id].username}</h1>
      <h3 className='text-3xl text-red-400 font-bold' >{users[id].city}</h3>
      <button onClick={()=>navigate(-1)}  className='rounded-md mt-5 px-4 py-2 bg-red-400' >Back</button>
    </div>
  )
}

export default UserDetails