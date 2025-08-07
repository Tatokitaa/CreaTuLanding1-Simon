import './CartWidget.css'

const CartWidget = () => {
  return (
    <div className="cart-widget">
      <button className="cart-button">
        <span className="cart-icon">🛒</span>
        <span className="cart-count">3</span>
      </button>
    </div>
  )
}

export default CartWidget
