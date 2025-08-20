// import React, { useEffect } from 'react'

// const Services = () => {
//     useEffect(()=>{

//         console.log("Service component is Created")
//         return()=>{
//             console.log("Service component is Deleted")
//         }
//     })
//   return (
//     <div>Services</div>
//   )
// }

// export default Services


import axios from '../utils/Axios'
import React, { useEffect, useState } from 'react'

const Services = () => {
    const [first, setFirst] = useState("this is a normal data ")
    const [second, setSecond] = useState("this is a very large data ")



    const getUsers = () => {
        
        axios
            .get("/users")
            .then((users) => {
                 console.log(users);
                

            }).catch((err) => console.log(err));
    }


    useEffect(() => {
        getUsers();
        console.log("Service component is Created")
        return () => {
            console.log("Service component is Deleted")
        }
    }, [second])
    return (
        <div>
            <h1>{first}</h1>
            <button onClick={() => setFirst("Normal data has been changed")} className='rounded bg-red-400 p-2 mb-10' >Change</button>
            <h1>{second}</h1>
            <button onClick={() => setSecond("Very Large data has been changed")} className='rounded bg-blue-400 p-2 mb-10'>change</button>
        </div>
    )
}

export default Services