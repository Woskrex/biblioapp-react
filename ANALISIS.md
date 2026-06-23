# Análisis de la Aplicación - Catálogo Digital
**Estudiante:** Brian
**Sede:** INACAP Antofagasta

## 1. Cómo está organizado el código (Componentes)
La aplicación la separé en cuatro componentes para que el código esté ordenado y no tener todo metido en un solo archivo grande:

*   **App.jsx**: Es el componente principal. Aquí guardo los estados para saber qué está buscando el usuario y qué filtro de estado está activo. También filtra la lista de libros en tiempo real y calcula cuántas novedades hay para mostrarlas en el banner azul.
*   **FiltroEstado.jsx**: Muestra los botones de "Todos", "Disponible", "Prestado" y "Reservado". Funciona pasándole el estado desde App.jsx para que cambie la lista cuando el usuario hace clic.
*   **ListaLibros.jsx**: Recibe la lista de libros que ya pasó por el filtro y hace un .map() para renderizar las tarjetas una por una.
*   **LibroCard.jsx**: Es el diseño de la tarjeta del libro. Muestra el título, los autores, el año y cambia el color del borde si el libro es nuevo, o el color de fondo según si está prestado o disponible.

---

##2. Errores solucionados y Calidad

Durante las pruebas de la página se arreglaron un par de fallas importantes para que la aplicación sea más estable:

*   **Validación con Prop-Types**: Se usó la librería prop-types en los componentes para asegurar que los datos que se pasan (como strings o números) sean los correctos y evitar que la aplicación falle por tipos de datos cambiados.
*   **Arreglo de pantalla negra (Datos nulos)**: Había un problema crítico donde la aplicación se caía por completo al intentar cargar el catálogo. Esto pasaba porque algunos libros venían con el campo de autores vacío o en `null`, y el método `.join(', ')` no puede leer datos nulos.
*   **Solución aplicada**: Para arreglarlo sin que se rompiera la página, cambié la lógica usando encadenamiento opcional (`autores?.join`) y un operador de respaldo (`|| 'Autor Desconocido'`). De esta forma, si un autor viene fallado o no existe, la aplicación no se va a negro y muestra un texto amigable en su lugar.

---

## 3. Conclusión
Con esta estructura la app responde rápido al hacer búsquedas y cliquear los filtros, además de quedar protegida si es que la base de datos o el JSON de los libros viene con algún campo incompleto.