import React from 'react'
import { steps } from '../data/Step'

const Download = () => {
  return (
    <div className=' h-screen w-full py-7 px-20 flex gap-4'>
        <div className='w-[45%] h-full mx-10 '>
     <img src='src/assets/Adobe Express - file.png'/>
        </div>
        <div className='w-[55%] h-full  space-y-5'>
           <div>
             <div className='text-2xl font-semibold flex gap-2'><p>Join</p> <p className='text-emerald-600'>Starbucks Rewards ,</p> </div>
            <p  className='text-2xl font-semibold flex gap-2'>earn points, get free coffee</p>

           </div>
           <div className='flex flex-col gap-2 '>
            {
            steps.map((item,index)=>{
               return  <div key={index} className='flex h-14 w-full  items-center px-2 gap-3 '>
              <p className='h-8 w-8 rounded-full bg-white text-center font-semibold text-xl text-emerald-600'>
              {item.num}
              </p>
              <div>
                <p className='text-sm text-olive-500'>step {item.step}</p>
                <p className='flex gap-2'>{item.text}</p>
              </div>
            </div>

            })
           }
           </div>

           <div className=' h-25 w-full flex flex-col  px-4 justify-center gap-4'>
           <div className='flex gap-5'>
            
              <div className='bg-black hover:scale-105 flex w-30 h-9  rounded-md p-2 items-center'>
                <div className='w-8 h-9  overflow-hidden flex '>
                    <img src='src/assets/aple.jpg' alt='image' className='object-cover'/>

                </div>
                <div className='text-white'>
                    <p className=' text-[8px] text-gray-300'>Available on the</p>
                    <p className='text-xs'>App Store</p>
                </div>

              </div>

                <div className='bg-black hover:scale-105 flex w-30 h-9  rounded-md p-2 items-center'>
                <div className='w-8 h-full overflow-hidden flex'>
                    <img src='src/assets/gp.jpg' alt='image' className='object-cover'/>

                </div>
                <div className='text-white'>
                    <p className=' text-[8px] text-gray-300'>Get it on</p>
                    <p className='text-xs'>Google Play</p>
                </div>
              

              </div>
           </div>
             
   <p className='text-[11px] underline'>Learn more about starbucks rewards</p>
           </div>
             

        </div>

    
    </div>
  )
}

export default Download
