import React, { useEffect } from 'react'

import { useDispatch, useSelector } from 'react-redux'
import { asyncgetproducts } from '../store/actions/ProductActions'

const Products = () => {
  const {products} =   useSelector((state) => state.ProductReducer); //Global state
  
  const dispatch = useDispatch()
  useEffect(()=> {
    // dispatch(getProducts())
    dispatch(asyncgetproducts());
    
  },[]) ;

    
  


  return (
    <div className='m-auto container p-10 bg-red-100'>
      <h1 className='text-2xl font-bold text-red-900'>
        Product list
      </h1>
      <ul>
        {products &&
          products.map((products, index) => {
          return (
            <li key={products.id}>
              <h1>
                {products.title} {" "}
                  <span onClick={()=>DeleteHandler(index)} className='text-bold cursor-pointer px-1 rounded bg-red-200'>X</span> 
              </h1> 
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Products