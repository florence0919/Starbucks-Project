import { Mail, MapPin, MapPinIcon, Phone } from 'lucide-react'
import React from 'react'
import { FaFacebook, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='h-60 w-full bg-moss px-18 flex py-8'>
        <div className='w-[50%] h-full '>
            <div className='w-full h-15  flex items-center gap-6 text-white'>
                <p className='h-10 w-10 flex items-center justify-center rounded-full bg-emerald-600'><MapPinIcon/></p>
                <div className='flex flex-col '>
                    <p className='text-sm'>Sanischare Road</p>
                    <p className='text-md font-bold'>Birtamod,Jhapa</p>

                </div>

            </div>
              <div className='w-full h-15  flex items-center gap-6 text-white'>
                <p className='h-10 w-10 flex items-center justify-center rounded-full bg-emerald-600'><Phone/></p>
                <div className='flex flex-col '>
                   
                    <p className='text-md font-bold'>98000000</p>

                </div>

            </div>
              <div className='w-full h-15  flex items-center gap-6 text-white'>
                <p className='h-10 w-10 flex items-center justify-center rounded-full bg-emerald-600'><Mail/></p>
                <div className='flex flex-col '>
                  
                    <p className='text-md font-bold text-emerald-400'>support@gmail.com</p>

                </div>

            </div>

        </div>
        <div className='w-[50%] h-full  px-15 space-y-4 text-white'> 
               <p className='text-xl text-center font-semibold'>About the company</p>
               <p className='text-md'>This store is available for anytime,anywhere for your covenience yay you can find drinks coffee</p>
               <div className='flex gap-4 mt-5 h-12 w-60  items-center'>
            <p><FaFacebook size={30}/></p>
            <p><FaInstagram size={30}/></p>

               </div>

        </div>



      
    </div>
  )
}

export default Footer
