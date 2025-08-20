import React, { useState } from 'react'
import PropnState from './components/PropnState'
import Navbar from './components/Navbar'

function App() {
  const data = [
    {name : "Challenger",artist: "Anish",added: false,image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?q=80&w=1365&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    {name : "Mood",artist: "Manish",added: false,image: "https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    {name : "Lofi",artist: "Anuj",added: false,image: "https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?q=80&w=766&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"         },
    {name : "Background",artist: "Prime",added: false,image: "https://images.unsplash.com/photo-1712847333437-f9386beb83e4?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"  },

  ]
  const[songData , setSongData] = useState(data) ;
  const handleClick = (index)=> {
    setSongData((prev)=>{
      return prev.map((item , itemIndex)=>{
        if(itemIndex === index ) return{...item , added: !item.added};
        return item;


      })
    } )
  }

   return (
    <>
    <div className='w-full h-screen bg-zinc-300'>
      <Navbar data = {songData} />
      <div className='px-20 flex gap-10 mt-10 flex-wrap'>

      {songData.map((obj, index)=>(
        <PropnState data = {obj} handleClick = {handleClick} index={index} key={index} />
        ))}

{/* render garaune part raixa yo  */}
      </div>
    </div>
    </>
  )
}

export default App

// import React, { useState } from 'react'
// import Mainform from './components/Mainform'
// import Cards from './components/Cards'

// function App() {
//   const [users, setUsers] = useState([])
//   const handleFormSubmitData = (data)=> {
//     setUsers([...users, data])

//   }
//   const handleRemove = (id)=>{
//     setUsers(()=> users.filter((item, index)=> index != id))
//   }

//   return (
//     <div className='w-full h-screen bg-zinc-900 flex items-center justify-center'>
//       <div className="container mx-auto text-white">

//         <Cards handleRemove={handleRemove} users= {users} />
//         <Mainform handleFormSubmitData= {handleFormSubmitData}/>
//       </div>
//     </div>
//   )
// }

// export default App