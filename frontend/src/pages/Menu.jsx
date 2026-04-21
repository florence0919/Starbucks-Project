import React, { useState } from 'react'
import DrinkCard from '../components/DrinkCard';
import MenuCard from '../components/MenuCard';
import { menuData } from '../data/Menu';
import Button from "../components/Button"


const Menu = () => {
  const[category,setCategory]=useState("All");
  const filtered=menuData.filter((f)=>(category==="All"?true:f.cat===category))
  
  return (
    <div className='w-full min-h-screen bg-beige px-20 py-8'>
      <h1 className='text-center text-xl text-emerald-800 font-bold'>MENU</h1>
      <div className='h-30 w-full mt-5 flex justify-center items-center p-2'>
        <div onClick={()=>setCategory(category==="hot"     ?"All":"hot")} value="hot" className='h-full w-50  '>
          <div className='h-20 w-20 rounded-full bg-amber-800 overflow-hidden flex items-center border-2 border-brown-600' >
        <img src='src/assets/hot.jpg' alt='image' className='object-cover h-full w-full'/>

          </div>
          <p>Hot Coffee</p>
        </div>

        <div onClick={()=>setCategory("cold")} value="cold" className='h-full w-50 '>
           <div className='h-20 w-20 rounded-full bg-amber-800 overflow-hidden border-2 border-brown-600 '>
<img src='src/assets/cold.jpg' className='object-cover h-full w-full'/>

          </div>
          <p>Cold Coffee</p>

        </div>
        <div>
          
        </div>

<Button onClick={()=>setCategory("All")}>Clear</Button>
      </div>
      <div className='w-full  py-4 grid grid-cols-4 gap-6'>
       {filtered.map((item,index)=>{
        return  <MenuCard key={index} item={item}/>
        
       })}
       


      </div>
        

      
    </div>
  )
}

export default Menu
