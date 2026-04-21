import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { createContext } from 'react'

const CounterContext = createContext()


export const CountProvider = ({ children }) => {
    const [count, setCount] = useState(0);
    const add = () => {
        return setCount(count + 1);
    }

    return (
        <CounterContext.Provider value={{ add,count }}>
            {children}
        </CounterContext.Provider>
    )
}
export const useCounter = () => useContext(CounterContext)

