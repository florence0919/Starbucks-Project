import React from 'react'
import Button from '../components/Button'
import cf from '../assets/cf.png'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Landing = () => {
  return (
    <div className='h-full w-full flex sm:flex-row md:flex-row  lg:flex-row  px-25   flex-col'>
        <div className='w-[40%] h-fit  mx-13 py-10 space-y-4 mt-4  order-2 sm:order-1 md:order-1 lg:order-1'>
   <p className='text-olive-600 text-sm '>SUMMER DRINKS</p>
   <p className='text-4xl font-semibold text-brown-900 tracking-wide'>Meet our new</p>
   <p className='text-4xl flex gap-3 font-semibold tracking-wide '><p className='text-emerald-600'>Summer </p><p className='text-brown-900'> Coffee drinks</p></p>
   <p className='w-70 text-sm text-olive-600'>cold drinnk treat for this hot summer tto refresh your mind and body</p>


<div className='mt-8'>
       <Button><p className='text-sm'>Find out More</p></Button>
</div>


        </div>
        <div className='w-[60%] relative    h-screen py-4 order-1  sm:order-2 md:order-2 lg:order-2'>
            <img src={cf} alt="coffee image" className='h-auto w-full object-contain drop-shadow-2xl'/>
           <div className='absolute w-70 h-25 bg-emerald-600 -mt-30 ml-70 flex'>
            <div className='w-[20%] h-full text-gray-200 bg-emerald-500'>
              <p className='h-[50%] bg-emerald-700 flex items-center justify-center'><ChevronLeft size={18}/> </p>
              <p className='h-[50%] bg-teal-800 text-center flex items-center justify-center'><ChevronRight size={18}/> </p>

            </div>
            <div className=' bg-moss h-full w-full flex flex-col gap-1  p-3  '>
              <p className='text-xs text-gray-300'>offer</p>
              <p className='text-md text-gray-100'>50% discount for almond capuccino </p>
              

            </div>

           </div>
        </div>
      
    </div>
  )
}

export default Landing
