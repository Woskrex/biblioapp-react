import PropTypes from 'prop-types';

function FiltroEstado({ estadoSeleccionado, alCambiarEstado }) {
  const estados = ['Todos', 'Disponible', 'Prestado', 'Reservado'];

  return (
    <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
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
  );
}

FiltroEstado.propTypes = {
  estadoSeleccionado: PropTypes.string.isRequired,
  alCambiarEstado: PropTypes.func.isRequired
};

export default FiltroEstado;