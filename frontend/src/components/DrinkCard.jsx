import React from 'react'

const DrinkCard = ({img,name,price}) => {
  return (
    <div>
         <div className='w-full h-[70%] bg-white hover:scale-105 duration-75 hover:shadow-brown-600 p-8 rounded-sm shadow-sm'>
                <div className='h-[72%]  w-full  overflow-hidden'>
                <img src={img} className='object-contain h-full w-full '/>
                </div>
                <div className='h-[28%] w-full  text-center py-2 space-y-2'>
                    <p className='font-semibold  px-4'>{name}</p>
                    <p className='text-xl text-emerald-700 font-bold tracking-wide'> $ {price}</p>

                </div>

            </div>
      
    </div>
  )
}

export default DrinkCard
