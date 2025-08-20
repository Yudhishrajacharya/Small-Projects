import React from 'react'


function Prop({text, color, onClick}) {
  return (
    <div className='' >
    <button className={`px-4 py-2 ${color} text-zinc-100  rounded-md m-2`} onClick={onClick} >{text} </button>
    </div>
  )
}

export default Prop

// props use hote hey apke components ko reusable bananeke liye ,  Consider karo , you  have a button and tmlai tyo button alag 
// alag thau ma rakhnu xa app ma,  to ap button component banaye , aur uska data hard coded karne ki jagah parent component se 
// se send karde aur child component se use karde 
