
import Home from '../components/Home'
import User from '../components/User'
import About from '../components/About'
import { Route, Routes } from 'react-router-dom'
import UserDetail from '../components/UserDetail'

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/user" element={<User />} >

        <Route path="/user/:name" element={<UserDetail />} /> 
        {/* child route vayo yo  */}
       
      </Route>
      <Route path="/about" element={<About />} />
    </Routes>
  )
}

export default Router