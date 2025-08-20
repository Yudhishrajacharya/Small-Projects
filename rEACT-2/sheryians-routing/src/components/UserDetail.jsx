import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const UserDetail = () => {
    const {name} = useParams()
    const navigate= useNavigate()

    const GoBackHandler = ()=>{

       navigate("/user");
    //    navigate(-1);
    //  -1  also works
    } 
    
    return (
        <div>
            <div className=' w-1/2 m-auto mt-10'>

                <h1 className='text-5xl mb-2 text-red-200 '>About</h1>
                <h1 className='text-3xl mt-3 text-green-500'> hi, {name} </h1>
                <button onClick={GoBackHandler} className='mt-5 text-white rounded-md px-3 py-2 bg-red-300' > Back </button>
            </div>

        </div>
    )
}

export default UserDetail

