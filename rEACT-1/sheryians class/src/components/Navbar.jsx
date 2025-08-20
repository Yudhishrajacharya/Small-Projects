import React from 'react'
import styles from "./style.module.css";
 

function Navbar({data}) {
  return (
    <div className='w-full px-20 py-3 flex justify-between items-center '>
      <h3 className='text-3xl'>Listenext</h3>
         <h3 className={styles.a}>
          <ul className='flex mt-4 gap-20'>
            <li><a href="#">Home</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </h3>
      <div className="flex p-3 px-4 py-2 bg-orange-600 rounded-md text-white gap-3">
     
        <h3 className=''>Favourites</h3>
        <h4>{data.filter(item => item.added).length}</h4>
      
      </div>

    </div>
  )
}

export default Navbar