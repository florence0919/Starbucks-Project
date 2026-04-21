import React from 'react'
import DrinkCard from '../components/DrinkCard'

const OfferPage = () => {
  return (
    <div className='w-full h-screen bg-cream px-25'>
        <h1 className='text-2xl font-semibold text-center text-brown-900 '>Our Exclusive Offers</h1>
        <div className='w-full h-full py-8 grid grid-cols-3  gap-10 px-15 '>
           
           <DrinkCard name="Coffe jhsjhd ieopd k withing" price="13" img="src/assets/cnamon.jpg" />
           <DrinkCard name="Macha Latte Frapucino with blended matcha" price="14.34" img="src/assets/macha.jpg"/>
           <DrinkCard name="Mango Latte Coffee with mango" price="12.12" img="src/assets/mango.jpg"/>

        </div>
      
    </div>
  )
}

export default OfferPage
