// import { Link, Route, Routes } from "react-router-dom"
// import Show from "./components/Show"
// import Services from "./components/Services"
// import Home from "./components/Home"

// const App = () => {

//   return (

//     <div className="pt-[5%] pl-[5%]">
//       <nav className="flex justify-center gap-10">

//         <Link to="/">Home</Link>
//         <Link to="/show">Show</Link>
//         <Link to="/services">Services</Link>
//       </nav>
//       <hr />
//       <Routes>

//         <Route path="/" element={<Home />} />
//         <Route path="/Show" element={<Show />} />
//         <Route path="/Services" element={<Services />} />

//       </Routes>

//     </div >
//   )


// }

// export default App




import React from 'react'
import Home from './components/Home'
import { Link, Route, Routes } from "react-router-dom"
import User from './components/User'
import About from './components/About'
import UserDetails from './components/UserDetails'


const App = () => {
  return (
    <div className='p-1 container w-1/2  m-auto'>


      <nav className='mt-10 flex justify-center gap-10'>
        <Link to="/" >Home</Link>
        <Link to="user" >User</Link>
        <Link to="/about" >About</Link>

      </nav>
      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/user' element={<User />} />

        <Route path='/user/:id' element={<UserDetails />} />

        <Route path='/about' element={<About />} />


      </Routes>



    </div>
  )
}

export default App