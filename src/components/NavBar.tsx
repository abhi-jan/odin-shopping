import { NavLink } from 'react-router'
import { ShopContext } from './ShopContent'
import '../styles/NavBar.css'
import homeIcon from '../assets/home.svg'
import storeIcon from '../assets/shop.svg'
import cartIcon from '../assets/cart.svg'
import { useContext } from 'react'

export function NavBar() {
  const { cartItems } = useContext(ShopContext); 
  return (
    <nav className="nav-bar">
      <div className="nav-item">
        <img className="nav-icon" src={homeIcon} alt="" />
        <NavLink
          to="/"
          className={({ isActive, isPending }) =>
            `nav-link${isActive ? ' active' : ''}${isPending ? ' pending' : ''}`
          }
        >
          Home
        </NavLink>
      </div>
      <div className="nav-item">
        <img className="nav-icon" src={storeIcon} alt="" />
        <NavLink
          to="/Store"
          className={({ isActive, isPending }) =>
            `nav-link${isActive ? ' active' : ''}${isPending ? ' pending' : ''}`
          }
        >
          Store
        </NavLink>
      </div>
      <div className="nav-item">
        <img className="nav-icon" src={cartIcon} alt="" />
        <NavLink
          to="/cart"
          className={({ isActive, isPending }) =>
            `nav-link${isActive ? ' active' : ''}${isPending ? ' pending' : ''}`
          }
        >
          {cartItems.length}
        </NavLink>
      </div>
    </nav>
  )
}

export default NavBar