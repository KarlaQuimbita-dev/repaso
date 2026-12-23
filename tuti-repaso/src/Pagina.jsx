import { Link } from 'react-router'
import './Pagina.css'

const Pagina = ({ titulo }) => {
  return (
    <div className="pagina">
      <h1>{titulo}</h1>
      <Link className="boton" to="/">Volver al inicio</Link>
    </div>
  )
}

export default Pagina
