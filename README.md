# Estoy aquí para ti

Tienda visual de peluches hecha con React, Vite y JavaScript. Actualmente funciona como una galería: no incluye backend, autenticación ni carrito de compras.

## Desarrollo

```sh
npm install
npm run dev
```

Para validar la aplicación:

```sh
npm run lint
npm run build
```

## Organización

- `src/components/`: encabezado, pie de página, tarjetas y cuadrícula reutilizables.
- `src/pages/`: inicio, galería filtrable y página Nosotros.
- `src/data/`: categorías y catálogo de productos.
- `src/routes/`: rutas de navegación.
- `src/styles/`: estilos de layout, componentes y páginas.
- `src/utils/`: utilidades para generar mensajes de consulta.
- `public/images/peluches/`: fotografías locales de los peluches.

## Productos y variantes

Cada producto en `src/data/products.js` contiene su categoría, precio manual, descripción e imágenes en `variants`. Cuando varias fotos corresponden al mismo peluche en distintos colores o diseños, se mantienen juntas como variantes del producto. Las miniaturas cambian la imagen visible y el modal permite recorrer todas las versiones. Las imágenes se sirven desde `public/images/peluches/`.

Los precios se guardan como números en la data y se muestran con el símbolo `$`; actualízalos allí cuando definas los precios finales.

El número de WhatsApp se configura en `src/data/store.js`. El botón de cada producto prepara un mensaje con el nombre, precio, variante seleccionada y URL pública de su imagen.
