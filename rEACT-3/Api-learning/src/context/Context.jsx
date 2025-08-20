import React, { createContext, useState } from 'react'

export const UserContext = createContext();


const Context = (props) => {
    const [users, setUsers ]=useState([

        {id: 0 , username: "John Doe", city : "USA" }, 
        {id: 1 , username: "Krishna", city : "INDIA" }, 
        {id: 2 , username: "Julie", city : "COLAMBIA" }, 
    ])
  return (
    
  <UserContext.Provider value = {{users, setUsers} }>
    {props.children}
  </UserContext.Provider>
  )
}

export default Context