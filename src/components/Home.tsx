import { Link } from 'react-router'
import '../styles/home.css'

export function Home() {
  return (
    <div className="Home">
      <h1>Welcome to Odin Page</h1>
      <p>Take a look around and find something you like.</p>
      <button type="button">
        <Link to="/store">Go To Store</Link>
      </button>
    </div>
  )
}

export default Home