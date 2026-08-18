import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Cursos from './pages/Cursos';
import Estudiantes from './pages/Estudiantes';
import Inscripciones from './pages/Inscripciones';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC', fontFamily: "'Inter', sans-serif" }}>
        <Navbar />
        <Routes>
          <Route path="/"               element={<Dashboard />} />
          <Route path="/cursos"         element={<Cursos />} />
          <Route path="/estudiantes"    element={<Estudiantes />} />
          <Route path="/inscripciones"  element={<Inscripciones />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
