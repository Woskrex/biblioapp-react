import PropTypes from 'prop-types';
import LibroCard from './LibroCard';

function ListaLibros({ libros }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {libros.map((libro) => (
        <LibroCard
          key={libro.id}
          titulo={libro.titulo}
          autores={libro.autores}
          editorial={libro.editorial}
          anio={libro.anio}
          estado={libro.estado}
          resumen={libro.resumen}
          esNovedad={libro.esNovedad}
        />
      ))}
    </div>
  );
}

ListaLibros.propTypes = {
  libros: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      titulo: PropTypes.string.isRequired,
      autores: PropTypes.arrayOf(PropTypes.string),
      editorial: PropTypes.string,
      anio: PropTypes.number,
      estado: PropTypes.string.isRequired,
      resumen: PropTypes.string,
      esNovedad: PropTypes.bool.isRequired
    })
  ).isRequired
};

export default ListaLibros;