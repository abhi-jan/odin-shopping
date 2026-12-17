import type { ReactElement } from 'react'
import Card from './Card'
import '../styles/Store.css'

function Store() {
  const cards: ReactElement[] = []

  for (let id = 1; id <= 20; id += 1) {
    cards.push(<Card key={id} id={id} />)
  }

  return (
    <main>
      <h1>Store</h1>
      <div id="store">{cards}</div>
    </main>
  )
}

export default Store