import React from 'react'
import Button from './Button'
import { useCart } from "../context/CartContext";

const MenuCard = ({item }) => {
   const { addToCart } = useCart();
  return (
    <div>
         <div className='w-65 h-78 bg-white px-8  rounded-sm shadow-sm'>
                <div className='h-[60%]  w-full  overflow-hidden'>
                <img src={item.img} className='object-contain h-full w-full '/>
                </div>
                <div className='h-fit w-full  text-center py-1 flex flex-col items-center'>
                    <p className='font-semibold  px-4'>{item.title}</p>
                 
                    <p className='text-xl text-emerald-700 font-bold tracking-wide'> $ {item.price}</p>
                    

                </div>
               <div className='mt-2 flex justify-center'>
                 <Button  onClick={() => addToCart(item)}>Add to Cart</Button>
               </div>

            </div>
      
    </div>
  )
}

export default MenuCard