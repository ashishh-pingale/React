import React from 'react'
import CartCard from '../Components/CartCard'

const Cart = ({cartItems}) => {
  return (
    <div className=''>
      {
        cartItems.map((elem) => {
          return <CartCard key={elem.id} product={elem}/>
        })
      }
      
    </div>
  )
}

export default Cart