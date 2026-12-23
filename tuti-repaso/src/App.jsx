import { Routes, Route } from 'react-router'
import Principal from './Principal'
import Pagina from './Pagina'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Principal />} />
      <Route path="/somos-tuti" element={<Pagina titulo="Somos TuTi" />} />
      <Route path="/nosotros" element={<Pagina titulo="Nosotros" />} />
      <Route path="/encuentranos" element={<Pagina titulo="Encuéntranos" />} />
      <Route path="/revista" element={<Pagina titulo="Revista" />} />
      <Route path="/oferta-laboral" element={<Pagina titulo="Oferta laboral" />} />
      <Route path="/alquila-tu-local" element={<Pagina titulo="Alquila tu Local" />} />
      <Route path="*" element={<Pagina titulo="Página no encontrada" />} />
    </Routes>
  )
}

export default App
