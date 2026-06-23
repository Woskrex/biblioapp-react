// src/App.jsx
import { libros } from './data/libros';

function App() {
  // Verificación en consola obligatoria para la Etapa 1
  console.log("Datos de los libros cargados:", libros);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>BiblioApp - Catálogo Digital</h1>
      <p>El proyecto base está listo y cargando los datos correctamente.</p>
    </div>
  );
}

export default App;