import { Link } from 'react-router'
import './Inicio.css'

const Inicio = () => {
  return (
    <div className="inicio">
      <div className="inicio-texto">
        <h1>PRECIOS BAJOS TODOS LOS DÍAS</h1>
        <Link className="boton" to="/somos-tuti">Más información</Link>
      </div>
      <div className="mapa" role="img" aria-label="Mapa de Ecuador y carrito de compras"></div>
    </div>
  )
}

export default Inicio
