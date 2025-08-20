import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementAsync, } from './reducers/counterSlice';

const App = () => {

  const {value} =  useSelector((state)=> state.counter);
  const dispatch = useDispatch()

  return (
    <div>
      <h1 className='mb-5 text-center font-bold text-3xl text-red-400'>
      counter : {value}
      </h1>
      <div className="text-center">
      <button onClick={()=> dispatch(increment())} className='border-red-900 border-2 rounded bg-transparent px-5  py-2' > Increament</button>
      {/* Non parameterized/ or non argumentative */}
      <button onClick={()=> dispatch(decrement())} className='mx-5 border-red-900 border-2 rounded bg-transparent px-5  py-2' > Decrement</button>
      <button onClick={()=> dispatch(incrementAsync(5))} className='mx-5 border-red-900 border-2 rounded bg-transparent px-5  py-2' > Increament by 5</button>
      {/* argument passed  , tyo counterSlice ko increamentByAmount ma janxa */}
      </div>
    </div>
    
  )
}

export default App
