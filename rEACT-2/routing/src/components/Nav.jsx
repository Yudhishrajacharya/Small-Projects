
import { Link, NavLink } from 'react-router-dom'

const Nav = () => {
    return (
        <nav className='mt-10 flex justify-center gap-10 '>

            <NavLink to="/" >
                {(e) => {


                    return <span className={[
                            e.isActive ? "text-green-600" : "",
                            e.isActive ? "font-bold" : ""

                 ].join(" ")}>Home</span>

                }}
            </NavLink>
            <NavLink style={(e) => {
                return {
                    color: e.isActive ? "Tomato" : "",
                    fontWeight: e.isActive ? "bold" : ""
                }
            }} to="/user" >User</NavLink>
            <NavLink className={(e) => {
                return [
                    e.isActive ? "text-purple-600" : "",
                    e.isActive ? "font-bold" : ""

                ].join(" ")
            }} to="/about" >About</NavLink>

        </nav>
    )
}

export default Nav