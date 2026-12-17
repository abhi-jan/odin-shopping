import { useContext, useMemo } from 'react'
import { ShopContext, type Product } from './ShopContent'
import '../styles/cart.css'

function Cart() {
  const { cartItems, addToCart, removeFromCart } = useContext(ShopContext)
  const countedItems = useMemo(() => {
    const itemsById = new Map<number, { product: Product; quantity: number }>()

    for (const product of cartItems) {
      const existingItem = itemsById.get(product.id)
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        itemsById.set(product.id, { product, quantity: 1 })
      }
    }

    return [...itemsById.values()]
  }, [cartItems])

  return (
    <main>
      <h1>Cart</h1>
      {countedItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {countedItems.map(({ product, quantity }) => (
            <div className="cart-item" key={product.id}>
              <h2>{product.title}</h2>
              <img src={product.image} alt={product.title} />
              <p>{product.description}</p>
              <p>Category: {product.category}</p>
              <p>${product.price.toFixed(2)}</p>
              <button
                type="button"
                aria-label={`Decrease quantity of ${product.title}`}
                onClick={() => removeFromCart(product)}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${product.title}`}
                onClick={() => addToCart(product)}
              >
                +
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default Cart