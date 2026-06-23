import PropTypes from 'prop-types';

function LibroCard({ titulo, autores, editorial, anio, estado, resumen, esNovedad }) {
  const estilosEstado = {
    Disponible: { backgroundColor: '#d4edda', color: '#155724', padding: '4px 8px', borderRadius: '4px' },
    Prestado: { backgroundColor: '#f8d7da', color: '#721c24', padding: '4px 8px', borderRadius: '4px' },
    Reservado: { backgroundColor: '#fff3cd', color: '#856404', padding: '4px 8px', borderRadius: '4px' }
  };

  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      margin: '10px 0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      backgroundColor: '#fff',
      borderLeft: esNovedad ? '5px solid #007bff' : '1px solid #ccc'
    }}>
      {esNovedad && (
        <span style={{ 
          backgroundColor: '#007bff', 
          color: '#fff', 
          padding: '2px 6px', 
          borderRadius: '4px', 
          fontSize: '11px', 
          fontWeight: 'bold', 
          display: 'inline-block', 
          marginBottom: '5px' 
        }}>
          ¡NUEVO!
        </span>
      )}

      <h3 style={{ margin: '0 0 10px 0' }}>{titulo}</h3>
      <p><strong>Autores:</strong> {autores?.join(', ') || 'Autor Desconocido'}</p>
      <p><strong>Editorial:</strong> {editorial} ({anio})</p>
      <p><strong>Resumen:</strong> {resumen}</p>
      <p style={{ marginTop: '15px' }}>
        <strong>Estado: </strong> 
        <span style={estilosEstado[estado] || {}}>{estado}</span>
      </p>
    </div>
  );
}

LibroCard.propTypes = {
  titulo: PropTypes.string.isRequired,
  autores: PropTypes.arrayOf(PropTypes.string),
  editorial: PropTypes.string,
  anio: PropTypes.number,
  estado: PropTypes.oneOf(['Disponible', 'Prestado', 'Reservado']).isRequired,
  resumen: PropTypes.string,
  esNovedad: PropTypes.bool
};

LibroCard.defaultProps = {
  autores: ['Autor Desconocido'],
  editorial: 'Editorial No Especificada',
  anio: new Date().getFullYear(),
  resumen: 'Sin resumen disponible.',
  esNovedad: false
};

export default LibroCard;