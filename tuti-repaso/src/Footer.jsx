import { Link } from 'react-router'
import './Footer.css'

const Footer = () => {
  return (
    <div className="footer">
      <div className="copyright">
        Copyright - TuTi - Todos los derechos reservados.
        <p className="aviso">Proyecto académico de práctica · No oficial</p>
      </div>
      <div className="footer-menu">
        <Link to="/somos-tuti"><strong>Somos TuTi</strong></Link>
        <Link to="/nosotros">Nuestras marcas</Link>
        <Link to="/encuentranos">Encuéntranos</Link>
        <Link to="/revista">Revista</Link>
        <Link to="/oferta-laboral">Trabaja con nosotros</Link>
        <Link to="/alquila-tu-local">Alquila tu local</Link>
      </div>
      <div className="footer-contacto">
        <strong>Llámanos</strong>
        <p>(593) 995644186</p>
        <strong>Escríbenos</strong>
        <p>tuti@gmail.com</p>
      </div>
    </div>
  )
}

export default Footer
