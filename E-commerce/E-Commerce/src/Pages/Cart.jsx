import React, { useContext } from 'react'
import CartCard from '../Components/CartCard'
import { MyStore } from '../context/MyContext'

const Cart = () => {
  let {cartItems} = useContext(MyStore)
  return (
    <div className='gap-4'>
      {
        cartItems.map((elem) => {
          return <CartCard key={elem.id} product={elem}/>
        })
      }
      
    </div>
  )
}

export default Cart