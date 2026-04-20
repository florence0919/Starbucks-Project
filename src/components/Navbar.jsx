import { Locate, Map } from 'lucide-react'
import React from 'react'
import Button from './Button'
import logo from "../assets/logo.png"
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate=useNavigate();
  return (
    <div className='h-15 flex items-center w-full bg-white px-10 justify-between'>
       <div className='flex  gap-3 items-center'>
         <p className='w-10 h-10 rounded-full '>
          <img src={logo} alt='img'/>
         </p>
        <div className='flex gap-2'><p className='text-emerald-600'><Map/></p><p className='text-sm text-olive-600 font-semibold'>Birtamode,jhapa</p></div>
       </div>
       <div>
        <Button onClick={()=>navigate("/sign")}>Sign Up</Button>
       
       </div>
      
    </div>
  )
}

export default Navbar
