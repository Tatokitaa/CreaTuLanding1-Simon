import './ItemListContainer.css'

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="item-list-container">
      <div className="container">
        <div className="welcome-section">
          <h1 className="welcome-title">¡Descubre tu estilo!</h1>
          <p className="welcome-message">{greeting}</p>
          <button className="cta-button">Explorar Productos</button>
        </div>
        
        <div className="features-section">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Envío Gratis</h3>
            <p>En compras superiores a $50</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Pago Seguro</h3>
            <p>Múltiples métodos de pago</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Calidad Premium</h3>
            <p>Productos de la mejor calidad</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>Devolución Fácil</h3>
            <p>30 días para devoluciones</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ItemListContainer
