import { useState } from 'react';
import { libros } from './data/libros';
import ListaLibros from './components/ListaLibros';
import FiltroEstado from './components/FiltroEstado';

function App() {
  const [filtro, setFiltro] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  const busquedaNormalizada = busqueda.trim().toLowerCase();

  const librosFiltrados = libros.filter((libro) => {
    const coincideEstado = filtro === 'Todos' || libro.estado === filtro;
    const coincideTitulo = libro.titulo.toLowerCase().includes(busquedaNormalizada);
    return coincideEstado && coincideTitulo;
  });

  // ETAPA 5: Contador automático de libros que son novedad
  const totalNovedades = libros.filter(libro => libro.esNovedad).length;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>BiblioApp - Catálogo Digital</h1>
      
      {/* Indicador de novedades de la biblioteca */}
      <div style={{ backgroundColor: '#007bff', color: '#fff', padding: '10px', borderRadius: '4px', marginBottom: '20px', fontWeight: 'bold' }}>
        🔥 ¡Tenemos {totalNovedades} novedades en el catálogo que te pueden interesar!
      </div>

      <hr style={{ margin: '20px 0' }} />
      
      <FiltroEstado 
        filtroActual={filtro}
        alCambiarFiltro={setFiltro}
        textoBusqueda={busqueda}
        alCambiarBusqueda={setBusqueda}
      />

      {librosFiltrados.length === 0 ? (
        <div style={{ padding: '20px', textAlign: 'center', color: '#721c24', backgroundColor: '#f8d7da', borderRadius: '4px' }}>
          <strong>No hay libros que coincidan con la búsqueda o el filtro seleccionado.</strong>
        </div>
      ) : (
        <ListaLibros libros={librosFiltrados} />
      )}
    </div>
  );
}

export default App;