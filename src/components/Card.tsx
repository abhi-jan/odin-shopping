import { useContext, useEffect, useState } from 'react'
import { ShopContext, type Product } from './ShopContent'
import '../styles/card.css'

type CardProps = {
  id: number
}

export function Card({ id }: CardProps) {
  const { addToCart } = useContext(ShopContext)
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProduct() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const loadedProduct: Product = await response.json()
        setProduct(loadedProduct)
      } catch (loadError) {
        if (loadError instanceof DOMException && loadError.name === 'AbortError') {
          return
        }

        setError(
          loadError instanceof Error ? loadError.message : 'Failed to load product',
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadProduct()

    return () => controller.abort()
  }, [id])

  return (
    <div>
      {isLoading && <p>Loading product...</p>}
      {error && <p role="alert">{error}</p>}
      {product && (
        <div className='card'>
          <h2>{product.title}</h2>
          <img src={product.image} alt={product.title} />
          <p>{product.description}</p>
          <p>Category: {product.category}</p>
          <p>${product.price.toFixed(2)}</p>
          <button type="button" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      )}
    </div>
  )
}

export default Card