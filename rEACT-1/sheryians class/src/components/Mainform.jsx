import React from 'react'
import {useForm} from 'react-hook-form'

function Mainform({handleFormSubmitData}) {
  const{register , handleSubmit, reset}= useForm()
  const handleFormSubmit = (data)=>{
    handleFormSubmitData(data);
    reset();
  }
  return (
    <div className='mt-10 flex justify-center'>
         
        <form action="" className='flex gap-10' onSubmit={handleSubmit(handleFormSubmit)}>
            <input {...register('name', {required: true})} className='rounded-md px-2 py-1 text-base font-semibold outline-3 ' type="text" placeholder='Name' />
            <input {...register('email', {required: true})} className='rounded-md px-2 py-1 text-base font-semibold outline-3' type="email" placeholder='name@Email.com' />
            <input {...register('image', {required: true})} className='rounded-md px-2 py-1 text-base font-semibold outline-3' type="text" placeholder='Image Url' />
            <input className='rounded-md px-5 py-1 bg-green-600 text-base font-semibold outline-3' type="submit" />
                        
        </form>
    
    </div>
  )
}

export default Mainform