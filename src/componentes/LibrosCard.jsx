// src/components/ListaLibros.jsx
import PropTypes from 'prop-types';
import LibroCard from './LibroCard';

function ListaLibros({ libros }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {libros.map((libro) => (
        <LibroCard
          key={libro.id} // BUENA PRÁCTICA: Asignación segura usando el ID único
          titulo={libro.titulo}
          autores={libro.autores}
          editorial={libro.editorial}
          anio={libro.anio}
          estado={libro.estado}
          resumen={libro.resumen}
        />
      ))}
    </div>
  );
}

// Validación obligatoria con PropTypes
ListaLibros.propTypes = {
  libros: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      titulo: PropTypes.string.isRequired,
      autores: PropTypes.arrayOf(PropTypes.string),
      editorial: PropTypes.string,
      anio: PropTypes.number,
      estado: PropTypes.string.isRequired,
      resumen: PropTypes.string
    })
  ).isRequired
};

export default ListaLibros;