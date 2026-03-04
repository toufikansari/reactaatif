import React from 'react'
import img from '../assets/img.png'
import img2 from '../assets/Tanjiro.jpg'



const Card = (props) => {
  return (
    <>
      <div className=' rounded-2xl border-2 w-70 bg-gray-200 p-10 m-10  flex flex-col items-center gap-6 hover:border-gray-500  hover:shadow-[0_0_25px_#333] duration-300 '>
        <img className=' rounded-2xl w-40 h-50' src={props.img} alt="" />
        <h1 className='text-4xl font-bold'>{props.name}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate, corrupti?</p>
        <button className='border w-35 rounded-2xl hover:bg-black hover:text-white duration-300 '>Know More </button>
        
      </div>
    </>
  )
}

export default Card