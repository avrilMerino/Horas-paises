# Horas-paises

## App.js
- Es el componente principal.
- Guarda el estado (`paisSeleccionado`, `hora`).
- Contiene la lógica del reloj y el `useEffect`.
- Usa tres veces el componente `Boton`.

## Boton.js
- Es un componente reutilizable.
- Solo representa un botón genérico que recibe:
  - `texto`
  - `onClick`
- No tiene lógica propia del reloj, solo presentación y evento.

## index.css
- Contiene todos los estilos:
  - Fondo rosa
  - Título
  - Hora
  - Botones

## Ejecutar el proyecto
```bash
npm install
npm start
