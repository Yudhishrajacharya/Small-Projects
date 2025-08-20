import React from 'react'


function PropnState({data, handleClick , index}) {
  const{ image, artist , added, name} = data;
  return (
    <div className='w-60 bg-zinc-100 p-4 rounded-md flex gap-4 pb-10 relative mt-10 shadow-md/30'>
      <div className="w-20 h-20 bg-orange-600 rounded-md overflow-hidden">
        <img className='w-full h-full object-cover' src={image} alt="" />
      </div>
      <div className="">
        <h3 className='text-sl leading-none font-semibold'>{name}</h3>
        <h6 className='text-sm'>{artist}</h6>
      </div>
      <button onClick={()=> handleClick(index)} className={`px-3 py-2 ${added===false?'bg-orange-600' :'bg-teal-600'} 
      absolute mb-1 bottom-0 left-1/2 -translate-x-[12%] translate-y-[-20%] text-xs text-white rounded-md 
      whitespace-nowrap shadow-md/30 overflow-hidden`}>{added === false ? "Add to Favourites" : "Added"}</button>

    </div>
  )
}

export default PropnState