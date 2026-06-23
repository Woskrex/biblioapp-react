// src/App.jsx
import { libros } from './data/libros';
import ListaLibros from './components/ListaLibros';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>BiblioApp - Catálogo Digital</h1>
      <hr style={{ margin: '20px 0' }} />
      <ListaLibros libros={libros} />
    </div>
  );
}

export default App;