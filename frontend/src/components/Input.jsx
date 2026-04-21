import React from 'react'

const Input = ({label,onChange,type}) => {
  return (
    <div className='flex gap-3'> 
    {label &&(
        <label className='w-30'>
            {label}
        </label>
    )}
     <input type={type} onChange={onChange} className='w-50 h-10 border rounded-xl '/>

      
    </div>
  )
}

export default Input
