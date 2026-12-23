import { Link } from 'react-router'
import './Header.css'

const Header = () => {
  return (
    <div className="header">
      <Link to="/" aria-label="Ir a la página principal">
        <div className="logo" role="img" aria-label="Logo TuTi"></div>
      </Link>
      <div className="menu">
        <Link to="/somos-tuti">Somos TuTi</Link>
        <Link to="/nosotros">Nosotros</Link>
        <Link to="/encuentranos">Encuéntranos</Link>
        <Link to="/revista">Revista</Link>
        <Link to="/oferta-laboral">Oferta laboral</Link>
        <Link className="boton" to="/alquila-tu-local">Alquila tu Local</Link>
      </div>
    </div>
  )
}

export default Header
