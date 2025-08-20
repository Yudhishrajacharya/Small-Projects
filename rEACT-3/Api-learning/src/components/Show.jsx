import React, { useEffect, useState } from 'react'
import axios from '../utils/Axios'

const Show = () => {


    const [Products, setProducts] = useState([])

    const getProducts = () => {
        
        axios
            .get("products")
            .then(products => {
                // console.log(products);
                setProducts(products.data);

            }).catch((err) => console.log(err));
    }
    useEffect(()=>{
        getProducts()

    },[])

    return (
        <>

            <hr />
            {/* <button onClick={getProducts} className=' mt-5 px-5 py-2 bg-red-400 rounded-md ' >Call Product API</button> */}
            <br /><br />


            <ul className='pt-5'>

                {Products.length > 0 ? Products.map(p => <li key={p.id} className='text-center mb-2  p-5 bg-red-300 rounded' >{p.title}</li>) :
                
                    <h1>Loading...</h1>}


            </ul>
        </>


    )
}

export default Show