import { NavLink, Outlet } from 'react-router-dom'
import './Pages/nav.css'

function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
         <NavLink to="/cart">Cart</NavLink>
        <NavLink to="/register">Register</NavLink>
      </nav>

      <Outlet />
    </>
  )
}

export default App