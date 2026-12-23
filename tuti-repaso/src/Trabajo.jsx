import { Link } from 'react-router'
import './Trabajo.css'

const Trabajo = () => {
  return (
    <div className="trabajo">
      <div className="trabajador" role="img" aria-label="Trabajador con uniforme azul"></div>
      <div className="trabajo-texto">
        <h2>Trabaja con nosotros</h2>
        <p>En TuTi contamos contigo y creemos en tus posibilidades.</p>
        <p><strong>¡En TuTi tú importas!</strong></p>
        <Link className="boton" to="/oferta-laboral">Aplica ahora</Link>
      </div>
    </div>
  )
}

export default Trabajo
