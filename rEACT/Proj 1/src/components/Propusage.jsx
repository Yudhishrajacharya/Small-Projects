import React from 'react'


function Propusage({values , handleClick , index}) {
    const{name , image, profession, friends}= values;
  return (
    <div>
        <div className='w-52 bg-white rounded-md overflow-hidden' >
            <div className="w-full h-32  bg-sky-200">
                <img className='w-full h-full object-cover ' src={image} alt="" />
            </div>
            <div className="w-full p-3">
                <h3 className='text-xl font-semibold' >{name}</h3>
                <h5 className='text-xs'>{profession}</h5>
                <button onClick={()=> handleClick(index)} className={` cursor-pointer mt-3 px-3 py-1 text-xs text-white ${friends ? "bg-green-500" : "bg-red-400"} font-semibold rounded-md`}>
                {friends === true ? "Friends ":" Add Friend"}</button>
            </div>
        </div>
    </div>
  )
}

export default Propusage