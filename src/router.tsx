import {
  createBrowserRouter,
  Outlet,
} from 'react-router'
import { NavBar } from './components/NavBar'
import Home from './components/Home'
import Store from './components/Store'
import Cart from './components/Cart'
import { ShopContentProvider } from './components/ShopContent'

function Layout() {
  return (
    <ShopContentProvider>
      <NavBar />
      <Outlet />
    </ShopContentProvider>
  )
}


export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'Store', element: <Store /> },
      { path: 'cart', element: <Cart /> },
    ],
  },
])