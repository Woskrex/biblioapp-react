// src/App.jsx
import { useState } from 'react';
import { libros } from './data/libros';
import ListaLibros from './components/ListaLibros';
import FiltroEstado from './components/FiltroEstado';

function App() {
  // Estados para controlar los filtros de la aplicación
  const [filtro, setFiltro] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  // DESARROLLO SEGURO: Normalizar la entrada del usuario antes de procesarla
  const busquedaNormalizada = busqueda.trim().toLowerCase();

  // Aplicación combinada de filtros (Búsqueda + Estado)
  const librosFiltrados = libros.filter((libro) => {
    const coincideEstado = filtro === 'Todos' || libro.estado === filtro;
    const coincideTitulo = libro.titulo.toLowerCase().includes(busquedaNormalizada);
    return coincideEstado && coincideTitulo;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>BiblioApp - Catálogo Digital</h1>
      <hr style={{ margin: '20px 0' }} />
      
      {/* Componente de control de filtros */}
      <FiltroEstado 
        filtroActual={filtro}
        alCambiarFiltro={setFiltro}
        textoBusqueda={busqueda}
        alCambiarBusqueda={setBusqueda}
      />

      {/* RENDERIZADO CONDICIONAL: Mensaje seguro si la lista queda vacía */}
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