import React from 'react'
import Button from '../components/Button'
import { useCounter } from '../context/CountContext'
const Counter = () => {

const{add,count} = useCounter();

  return (
    <div>
        <p>{count}</p>
        <button className='bg-amber-300 w-50' onClick={()=>add()}>Add</button> 
    </div>
  )
}

export default Counter;
