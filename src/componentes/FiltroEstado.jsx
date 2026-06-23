// src/components/FiltroEstado.jsx
import PropTypes from 'prop-types';

function FiltroEstado({ filtroActual, alCambiarFiltro, textoBusqueda, alCambiarBusqueda }) {
  const estados = ['Todos', 'Disponible', 'Prestado', 'Reservado'];

  return (
    <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      {/* BUENA PRÁCTICA: Input Controlado y seguro */}
      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="buscar" style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Buscar por título:</label>
        <input
          id="buscar"
          type="text"
          value={textoBusqueda}
          onChange={(e) => alCambiarBusqueda(e.target.value)}
          placeholder="Escribe el título de un libro..."
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>

      <div>
        <span style={{ fontWeight: 'bold', marginRight: '10px' }}>Filtrar por estado:</span>
        {estados.map((estado) => (
          <button
            key={estado}
            onClick={() => alCambiarFiltro(estado)}
            style={{
              padding: '6px 12px',
              marginRight: '5px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              cursor: 'pointer',
              backgroundColor: filtroActual === estado ? '#007bff' : '#fff',
              color: filtroActual === estado ? '#fff' : '#000',
              fontWeight: filtroActual === estado ? 'bold' : 'normal'
            }}
          >
            {estado}
          </button>
        ))}
      </div>
    </div>
  );
}

FiltroEstado.propTypes = {
  filtroActual: PropTypes.string.isRequired,
  alCambiarFiltro: PropTypes.func.isRequired,
  textoBusqueda: PropTypes.string.isRequired,
  alCambiarBusqueda: PropTypes.func.isRequired
};

export default FiltroEstado;