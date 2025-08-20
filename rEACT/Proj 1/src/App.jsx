
import React, { useState } from 'react'
import Prop from './Prop'
import Propusage from './components/Propusage'

function App() {
  // const [bgColor, setBgColor] = useState('')
  const data = [
    { name: "Yudhish", profession: "Painter", image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",friends : false  },
    { name: "Prime", profession: "Gamer", image: "https://images.unsplash.com/photo-1563183951-116ab8c4f710?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"       ,friends : false  },
    { name: "Rahul", profession: "Engineer", image: "https://images.unsplash.com/photo-1618393649689-c997c7455ef5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" ,friends : false  },
    { name: "Anushka", profession: "QA tech", image: "https://images.unsplash.com/photo-1676385901228-64ad87402847?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",friends : false  },

  ]
  const[realdata, setRealData]  = useState(data)
  // state jaha banti hey wahi modify ho sakti hey 
  const handleFriendsButton = (cardindex)=>{
    setRealData((previous)=>{
      return previous.map((item, index)=> {
        if(index === cardindex ){

          return{...item , friends : !item.friends}
        }
        return item;
      })

    }  )  
  }

  return (
    <>
      {/* <div className={`h-screen ${bgColor} `} >
        <Prop text="Blue" color="bg-blue-500"  onClick={() => setBgColor('bg-blue-300')}/>
        <Prop text="Red" color="bg-red-500" onClick={() => setBgColor('bg-red-200')} />
        <Prop text="Green" color="bg-green-500" onClick={() => setBgColor('bg-green-200')} />
        
      </div> */}
      <div className=" w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center" >
        {realdata.map((item, index )=>(
          <Propusage key ={index} index={index} handleClick = {handleFriendsButton} values= {item}/>
        ))}
      </div>
    </>
  )

}

export default App

// Prop drilling EXERCISE

// import React, { useState } from 'react'

// import Propusage from './components/Propusage'

// function App() {

//   const raw = [
//     { name: "Yudhish", profession: "Painter", image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",friends : false  },
//     { name: "Prime", profession: "Gamer", image: "https://images.unsplash.com/photo-1563183951-116ab8c4f710?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"       ,friends : false  },
//     { name: "Rahul", profession: "Engineer", image: "https://images.unsplash.com/photo-1618393649689-c997c7455ef5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" ,friends : false  },
//     { name: "Anushka", profession: "QA tech", image: "https://images.unsplash.com/photo-1676385901228-64ad87402847?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",friends : false  },

//   ];
//   const [data, setData] = useState(raw)
//   const handleClick = (changingIndex)=>{
//     setData((prev)=> {
//       return prev.map((item, index)=>{
//         if (index=== changingIndex) return{...item , friends: !item.friends}
//         return item;
//       })

//     })
//   }


//   return (
//     <>
      
//       <div className=" w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center" >
//         {data.map((item, index )=>(
//           <Propusage key ={index} index={index} handleClick={handleClick}  values= {item}/>
//         ))}
//       </div>
//     </>
//   )

// }

// export default App