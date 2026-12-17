import { createContext, useState, type ReactNode } from 'react'

export type Product = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
}

type ShopContextValue = {
  products: Product[]
  cartItems: Product[]
  addToCart: (product: Product) => void
  removeFromCart: (product: Product) => void
}

export const ShopContext = createContext<ShopContextValue>({
  products: [],
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
})

export function ShopContentProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<Product[]>([])

  function addToCart(product: Product) {
    setCartItems((currentItems) => [...currentItems, product])
  }

  function removeFromCart(product: Product) {
    setCartItems((currentItems) => {
      const itemIndex = currentItems.findIndex((item) => item.id === product.id)
      return currentItems.filter((_, index) => index !== itemIndex)
    })
  }

  return (
    <ShopContext.Provider
      value={{ products: [], cartItems, addToCart, removeFromCart }}
    >
      {children}
    </ShopContext.Provider>
  )
}
