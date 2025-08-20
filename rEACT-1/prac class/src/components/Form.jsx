// 1. Form handling : useRef

// import React, { useRef } from 'react'

// function Form() {
//     const name = useRef(null);
//     const age = useRef(null);

//     const handleSubmit = (event) =>{
//         event.preventDefault();
//         console.log(name.current.value , age.current.value)


//     }
//   return (
//    <form action="" onSubmit={handleSubmit}>
//     <input ref={name} placeholder='name' type="" />
//     <input ref={age} placeholder='age' type="" />
//     <input type="submit" />
//    </form>
//   )
// }

// export default Form


// 2. Form handling : Components

// import React, { useState } from 'react'

// function Form() {
//     const[val , setVal]= useState({name:"" , email:""})
//     const handleSubmit = (event)=> {
//         event.preventDefault()
//         console.log(val)

//     }
//   return (
//     <div>
//         <form action="" onSubmit={handleSubmit}>
//             <input onChange={(event)=>setVal({... val,name: event.target.value})} type="text " placeholder='name' />
//             <input onChange={(event)=>setVal({... val,email: event.target.value})} type="email" placeholder='Email@mail.com' />

//             <input type="submit" name="" id="" />
//         </form>

//     </div>
//   )
// }

// export default Form

// // //  3.React Hook Form 

// import React from 'react'
// import { useForm } from 'react-hook-form'

// function Form() {

//   const {register , handleSubmit} = useForm();
//   console.log(register())
//   return (
//     <div>
//       <form action="" onSubmit={handleSubmit(data=>console.log(data))}>
//         <input {...register('name')} type="text" placeholder='Name' />
//         <input {...register('email')} type="email" placeholder='Email'/>
//         <input type="submit" />
//       </form>
//     </div>
//   )
// }

// export default Form
