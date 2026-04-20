import React, { Children } from 'react'

const Button = ({onClick,children}) => {
  return (

         <div onClick={onClick} className='w-30 h-10 flex  hover:shadow-sm hover:scale-105 duration-75 items-center justify-center bg-moss text-white rounded-sm'>
          {children}
        </div>
      
   
  )
}

export default Button
