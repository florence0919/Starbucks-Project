import { HeartHandshakeIcon, StarsIcon } from 'lucide-react'
import React from 'react'
import { GiWrappedSweet } from 'react-icons/gi'

const Working = () => {
  return (
    <div className='w-full h-screen bg-cream flex flex-col px-22 items-center py-8'>
       
     
   <div className='h-20 w-full flex flex-col items-center'>
     <h1 className='font-bold text-2xl'>How It Works</h1>
     <p>Start sipping your way to delicious Rewards.</p>
   </div>
   
        <div className='grid grid-cols-3 gap-8 mt-17'>
             <div className='flex flex-col gap-3 '>
        <p className='text-xl text-green-600 font-bold flex justify-center'><StarsIcon size={30}/></p>  <div>
            <p className='text-2xl font-bold text-center'>Collect Stars</p>
            <p className='text-center'>Earn Stars by making eligible purchases and participating in challenges, offers and games.</p>
        </div>
    </div>
     <div className='flex flex-col gap-2 '>
        <p className='text-xl text-green-600 font-bold flex justify-center'><GiWrappedSweet size={35}/></p>  <div>
            <p className='text-2xl font-bold text-center'>Enjoy free treats</p>
            <p className='text-center'>Redeem your Stars for free food, drinks and more. Look forward to a birthday treat on us every year.</p>
        </div>
    </div>
     <div className='flex flex-col gap-2 '>
        <p className='text-xl text-green-600 font-bold flex justify-center'><   HeartHandshakeIcon size={30}/></p>  <div>
            <p className='text-2xl font-bold text-center'>Unlock benefits</p>
            <p className='text-center'>Keep earning Stars to increase your status and help you get to free faster. Discover more benefits at every level.</p>
        </div>
    </div>
            </div>



        
      
    </div>




      
      
 
  )
}

export default Working
