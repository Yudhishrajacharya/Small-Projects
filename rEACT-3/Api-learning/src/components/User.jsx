import React, { useContext, useState } from 'react'
import UserDetails from './UserDetails'
import { Link } from 'react-router-dom'
import { UserContext } from '../context/Context'

const User = () => {
    const {users, setUsers} = useContext(UserContext);
    
  return (

    <div>


      <h1 className='text-3xl' > User List</h1>
      <div className=" flex flex-col mt-10 w-1/2 gap-10 ">
          {users.map((u)=> {

           return (
             
          <Link key={u.id} to = {`/user/${u.id}`} className='p-3 bg-red-300'>{u.username}</Link>

          ) 

          })}
      </div>


    </div>
  )
}

export default User