import React from 'react'

const hero = (props) => {
  return (
    <div className=' flex items-center justify-center flex-row'>
     <h1 className=' font-extrabold text-2xl w-30 p-3 border bg-amber-400 m-2.5  '> Helo {props.name}..</h1>
    </div>
  )
}

export default hero