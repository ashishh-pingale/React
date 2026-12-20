import { Children, createContext, useState } from "react";

export const MyStore = createContext()

export const ContextProvider = ({children}) =>{

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])

  const increment = (id) =>{
    setCartItems((prev) =>{
        return prev.map((val) =>{
            return val.id === id ?  { ...val , quantity : val.quantity + 1 }: val
        })
        
    })
  }

  const decrement = (id) =>{
    setCartItems((prev) =>{
        return prev.map((val) =>{
            return val.id === id ?  { ...val , quantity : val.quantity - 1 }: val
        })
        .filter((val) => val.quantity > 0)
    })
  }
  console.log(cartItems)
  

     return <MyStore.Provider value={{isCartOpen , setIsCartOpen , cartItems , setCartItems , increment , decrement}}>
        {children}
        </MyStore.Provider>
}