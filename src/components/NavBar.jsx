import CartWidget from './CartWidget'
import './NavBar.css'

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-brand">
          <h2>🛒 Mi Tienda</h2>
        </div>
        
        {/* Navigation Links */}
        <ul className="navbar-nav">
          <li className="nav-item">
            <a href="#inicio" className="nav-link">Inicio</a>
          </li>
          <li className="nav-item">
            <a href="#productos" className="nav-link">Productos</a>
          </li>
          <li className="nav-item">
            <a href="#categorias" className="nav-link">Categorías</a>
          </li>
          <li className="nav-item">
            <a href="#contacto" className="nav-link">Contacto</a>
          </li>
        </ul>
        
        {/* Cart Widget */}
        <CartWidget />
      </div>
    </nav>
  )
}

export default NavBar
