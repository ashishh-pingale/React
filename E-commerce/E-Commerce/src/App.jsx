import axios from 'axios'
import React, { useEffect } from 'react'
import Navbar from './Components/Navbar'
import ProductCard from './Components/ProductCard'
import { useState } from 'react'
import Cart from './Pages/Cart'

const App = () => {
  const [productsData, setProductsData] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)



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
    <div className=''>
      <Navbar setIsCartOpen={setIsCartOpen} />

      {
        isCartOpen ?
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-7 gap-2'>
            <h1>Im a cart</h1>
            <Cart />
          </div>
          :
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-7 gap-2'>
            {
              productsData.map((elem) => {
                return <ProductCard key={elem.id} product={elem} />
              })
            }
          </div>
      }




    </div>
  )
}

export default App