import React from 'react'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'
import Working from './Working';

const Rewards = () => {
    const nav=useNavigate();
  return (
    <div className='min-h-screen w-full bg-beige'>
      <div className='h-25 w-full bg-emerald-800 text-white flex flex-col justify-center items-center'>
        <p className='text-xl font-bold '>Introducing the new Starbucks® Rewards</p>
        <p>With new ways to earn free favorites and more ways than ever to celebrate our best customers, it's a great day to be a member.</p>
      </div>
      <div className='w-full h-full px-20 flex'>
          <div className='w-[55%] h-fit  mx-13 py-10 space-y-4 my-24  order-2 sm:order-1 md:order-1 lg:order-1'>
   <p className='text-olive-600 text-2xl text-center'>Starbucks® Rewards</p>
   <p className='text-5xl font-semibold text-brown-900 tracking-wide text-center'>Free coffee is just the</p>
   <p className='text-5xl flex font-semibold tracking-wide justify-center'>beginning</p>
   <p className=' text-xl text-olive-600 text-center'>Join now to start enjoying exclusive benefits and unlocking more of what you love.</p>


<div className='mt-8 flex justify-center'>
       <Button onClick={()=>nav('/sign')}><p className='text-sm'>Join Now</p></Button>
</div>


        </div>
            <div className='w-[45%] rounded-full bg-beige  h-screen py-4 order-1  sm:order-2 md:order-2 lg:order-2 overflow-hidden'>
                    <img src="src/assets/catfe.jpg" alt="coffee image" className='h-auto w-full object-cover drop-shadow-2xl'/>\

</div>
      </div>
      <Working/>
    </div>
  )
}

export default Rewards
