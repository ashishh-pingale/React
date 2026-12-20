import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import Navbar from './Components/Navbar'
import ProductCard from './Components/ProductCard'
import { useState } from 'react'
import Cart from './Pages/Cart'
import { MyStore } from './context/MyContext'

const App = () => {
  console.log("App is rendering ....")
   let {cartItems , isCartOpen ,setCartItems ,setIsCartOpen} = useContext(MyStore)

  const [productsData, setProductsData] = useState([])

  const getProductData = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products")
      
      setProductsData(res.data)
    }

    catch (error) {
      console.log("error", error)
    }
  }

  useEffect(() => {
    getProductData()
  }, [])




  return (
    <div>
      <Navbar />

      {
        isCartOpen ?
          <div className=''>
            <Cart />
          </div>
          :
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-7 gap-2'>
            {
              productsData.map((elem) => {

              let isInCart = cartItems.find((val) => val.id === elem.id)
              

                return <ProductCard key={elem.id} product={elem} isInCart={isInCart} />
              })
            }
          </div>
      }




    </div>
  )
}

export default App