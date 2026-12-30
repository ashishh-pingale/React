import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByValue } from '../features/CounterSlice'

const LoginPage = () => {

    const [inpValue , setInpValue] = useState()

    let disptach = useDispatch()
    let {count} = useSelector((store) => store.counter)

  return (
    <div>
        <h1>Count is {count}</h1>
        <button onClick={() => disptach(decrement())}>Decrement</button>
        <button onClick={() => disptach(increment())}>Increment</button>
        <input onChange={(e) => setInpValue(e.target.value) } type="text" name="" id="" />
        <button onClick={() => disptach(incrementByValue(inpValue))}>Add To Count</button>
    </div>
  )
}

export default LoginPage