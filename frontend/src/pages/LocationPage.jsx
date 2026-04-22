
import { MapPin, Search } from 'lucide-react'
import React from 'react'
import { location } from '../data/location'

const LocationPage = () => {
  return (
    <div className=' h-screen w-full px-25  py-4'>

      <div className=' text-2xl font-semibold flex justify-center gap-2 ' >Find<p className='text-emerald-700'> the nearest</p> Starbucks</div>
      <div className='w-full h-120 bg-moss flex  mt-5'>
        <div className='w-[75%] h-full bg-blue-300'>
          <div className='w-full h-[80%]  overflow-hidden'>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1783.0152567402456!2d87.99119276015756!3d26.64750545025225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e5bb005c4053b9%3A0x1e16d5df26ae99cf!2sByte%20Gurkha!5e0!3m2!1sen!2snp!4v1776655351899!5m2!1sen!2snp" 
          className='w-full h-full' style={{border:0}} allowfullScreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
 

  
          </div>
          <div className='w-full h-[20%] bg-moss flex items-center px-5 gap-5'>
            <div className='bg-white h-9 w-45 text-sm  flex items-center gap-2 px-2'>
              <p><MapPin size={18}/></p>
              <p className='font-semibold'>birtamode,jhapa</p>

            </div>
            <div className='bg-white h-9 w-45 text-sm  flex items-center gap-2 px-2'>
              <p><Search size={18}/></p>
              <input type='text' placeholder='search by..' className='outline-0 '/> 

            </div>

          </div>
          


        </div>
            <div className='w-[25%] h-full bg-[#58936E] px-5 py-8 text-white '>
              <p className='font-semibold text-xl '>Found 10 coffee shops in your area</p>
              <hr className='mt-4'/>
         {
          location.map((item)=>{
             return <div className='w-full h-20 px-5  space-y-1 '>
              <hr/>
              <p>{item.name}</p>
              <p className='text-xs'>{item.location}</p>
              <p className='text-xs text-gray-200'>{item.num}</p>

            

          </div>
          })
         }
              
              


            </div>

      </div>
    </div>
  )
}

export default LocationPage
