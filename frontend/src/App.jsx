
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Download from './pages/Download'
import Landing from './pages/Landing'
import LocationPage from './pages/LocationPage'
import OfferPage from './pages/OfferPage'
import OrderPage from './pages/OrderPage'
import MainLayout from './layout/MainLayout'
import HomePage from './pages/HomePage'
import SignupPage from './pages/SignupPage'
import Menu from './pages/Menu'
import Rewards from './pages/Rewards'
import CartPage from './pages/CartPage'
import { CartProvider } from "./context/CartContext";
import Counter from './counter/Counter'
import { CountProvider } from './context/CountContext'


function App() {


  return (
      <CartProvider>
        <CountProvider>
<div className='w-full min-h-screen bg-beige '>
    <BrowserRouter>
   <Routes>
    <Route path='/' element={<MainLayout/>}>
    <Route index element={<HomePage/>}/>
    <Route path='/menu' element={<Menu/>}/>
    <Route path='/reward' element={<Rewards/>}/>
    <Route path='/cart' element={<CartPage/>}/>
    <Route path='/count' element={<Counter/>}/>



    </Route>
    <Route  path='/sign' element={<SignupPage/>}/>
   </Routes>
    
    </BrowserRouter>
      
      

      

    </div>
        </CountProvider>

      </CartProvider>
    
    
  )
}

export default App
