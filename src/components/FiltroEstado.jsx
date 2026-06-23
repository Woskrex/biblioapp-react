import PropTypes from 'prop-types';

function FiltroEstado({ estadoSeleccionado, alCambiarEstado, textoBusqueda, alCambiarBusqueda }) {
  const estados = ['Todos', 'Disponible', 'Prestado', 'Reservado'];

  return (
    <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
      
      {/* Barra de Búsqueda por Texto */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <label htmlFor="buscador" style={{ fontWeight: 'bold', color: '#333' }}>
          Buscar por título:
        </label>
        <input
          id="buscador"
          type="text"
          placeholder="Escribe el título de un libro..."
          value={textoBusqueda}
          onChange={(e) => alCambiarBusqueda(e.target.value)}
          style={{
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            fontSize: '14px',
            width: '100%',
            maxWidth: '400px'
          }}
        />
      </div>

      {/* Botones de Filtro por Estado */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        <strong>Filtrar por Estado:</strong>
        {estados.map((estado) => (
          <button
            key={estado}
            onClick={() => alCambiarEstado(estado)}
            style={{
              padding: '8px 12px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              backgroundColor: estadoSeleccionado === estado ? '#007bff' : '#f8f9fa',
              color: estadoSeleccionado === estado ? '#fff' : '#333',
              cursor: 'pointer',
              fontWeight: estadoSeleccionado === estado ? 'bold' : 'normal'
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
  estadoSeleccionado: PropTypes.string.isRequired,
  alCambiarEstado: PropTypes.func.isRequired,
  textoBusqueda: PropTypes.string.isRequired,
  alCambiarBusqueda: PropTypes.func.isRequired
};

export default FiltroEstado;