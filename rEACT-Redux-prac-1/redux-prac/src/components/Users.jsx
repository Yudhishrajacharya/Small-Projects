import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { incrementAsync, userDelete } from '../store/reducers/UserReducer';

const Users = () => {

  const {users} =   useSelector((state) => state.UserReducer); //Global state
  const dispatch = useDispatch();
  

  const DeleteHandler = (index)=>{
      setTimeout(()=>{

        dispatch(userDelete(index))
      },1000)
  }
  return (
    <div className='m-auto container p-10 bg-red-100'>
      <h1 className='text-2xl font-bold text-red-900'>
        User list
      </h1>
      <ul>
        {users.map((user, index) => {
          return (
            <li key={user.id}>
              <h1>
                {user.name} {" "}
                  <span onClick={()=>DeleteHandler(index)} className='text-bold cursor-pointer px-1 rounded bg-red-200'>X</span> 
              </h1> 
            </li>
          )
        })}
      </ul>

    </div>
  )
}

export default Users