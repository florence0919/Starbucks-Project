import { ArrowBigRightIcon, ArrowDownRightFromCircleIcon, ArrowRightCircleIcon } from 'lucide-react'
import React from 'react'
import img from "../assets/stabg.jpg"
import beans from "../assets/co.jpg"
import reward from "../assets/rew.jpg"
import hand from "../assets/gg.jpg"
import { useNavigate } from 'react-router-dom'

const OrderPage = () => {
    const nav=useNavigate();
    return (
        <div className='w-full h-screen flex gap-8 px-25 py-15'>
            <div onClick={()=>nav("/menu")} className='w-[50%] h-full bg-white shadow-xl'>
                <div className='w-full h-[75%] bg-amber-700 overflow-hidden'>
                    <img src={hand} className='h-full w-full object-cover'/>
                </div>
                <div   className=' w-full h-[25%] px-8 mt-2'>
                    <h1 className='text-xl font-semibold'>Make an online order</h1>
                    <p className='font-normal'>Order your drink ,set time and place</p>
                    <p>grab your fresh coffee</p>
                </div>
            </div>
            <div className='w-[50%] h-full flex flex-col gap-8  justify-between '>
                <div onClick={()=>nav("/reward")} className='h-[50%] bg-white shadow-md'>
                    <div className='h-[55%] w-full bg-emerald-800 flex justify-end overflow-hidden'>
                        <img src={reward} className='h-full w-full object-cover'/>
                    </div>
                    <div  className='h-[35%]  mt-3 w-full px-8'>
                        <h1 className='text-xl font-semibold'>
                            Join Starbucks Rewards</h1>
                        <p>Earn points,get free coffee and many other prices</p>

                    </div>
                </div>
                <div className=' h-[50%] gap-8 flex '>

                    <div className='bg-white shadow-md w-[50%] flex'>
                        <div className='w-[50%] h-full flex flex-col justify-around  mx-8'>
                            <p className='text-2xl'>03</p>

                            <p className='text-md font-semibold tracking-wide'>Find your perfect coffee</p>
                        </div>
                        <div className='w-[50%] bg-amber-600  h-full'>
                            <img src={beans} className=' h-full w-full object-cover'/>
                        </div>

                    </div>
                    <div className='bg-cover shadow-md  bg-center w-[50%]   ' style={{ backgroundImage: `url(${img})` }}>
                        <div className='bg-black/50 h-full w-full px-8 flex flex-col justify-around'>
                            <p className='text-white'><ArrowRightCircleIcon size={29} /></p>
                            <div >

                                <p className='text-white font-semibold'>Go to </p>
                                <p className='text-white font-semibold'>Starbucks Store</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default OrderPage
