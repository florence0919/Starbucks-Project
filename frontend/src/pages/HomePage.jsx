import React from 'react'
import Landing from './Landing'
import OrderPage from './OrderPage'
import OfferPage from './OfferPage'
import LocationPage from './LocationPage'
import Download from './Download'

const HomePage = () => {
  return (
    <div>
      <Landing/>
      <OrderPage/>
      <OfferPage/>
      <LocationPage/>
      <Download/>
    </div>
  )
}

export default HomePage
