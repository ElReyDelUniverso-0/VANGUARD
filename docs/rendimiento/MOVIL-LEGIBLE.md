# Limpieza y legibilidad móvil — primera intervención

Base revisada: e4899f09ddfd96d1f3109331f73f62ee4d903efa.

## Evidencia de producción
La portada mostraba descripciones de espacios a 11 px, acciones principales a 12 px y dos columnas incluso a 320 px. No era un zoom global del navegador: esas medidas estaban declaradas en los estilos.

## Cambios
- Hoja móvil acotada a portada, navegación compartida y ajustes. No cambia la escala de mapas, juegos o lienzos.
- Descripciones y acciones principales a 16 px; tarjetas en una columna hasta 760 px; controles y enlaces principales con áreas táctiles mayores.
- Se ocultan en móvil coordenadas ornamentales y la instrucción redundante de deslizar. El ojo y los emblemas se conservan.
- Detección de aparato en controles de configuración tras montar: primer render determinista para evitar React #418 por texto de pantalla/rendimiento diferente en servidor y móvil. Escucha cambios del breakpoint y limpia el listener.
- Artículos del teletipo con `prefetch={false}`: evita precargarlos por estar visibles sin impedir abrirlos. No elimina toda la precarga del sitio.

## Pruebas ejecutadas
Chromium sobre producción con la hoja candidata inyectada: 320/390/760 px: texto 11→16, acción 12→16, columna única, sin overflow. 1280 px: mismas medidas antes/después. Esto verifica CSS, NO SSR del candidato desplegado ni todas las funciones.
TypeScript acotado de configuración y carcasa: pasa. Build completo y comprobación del error de hidratación sobre candidato: pendientes.

## Limpieza todavía pendiente
Perfilar y optimizar Mundo 3D; no se retiró el globo ni se afirma que el lag esté arreglado. Revisar herramientas particulares con textos pequeños, duplicidades funcionales reales y capas persistentes. No se borran módulos por ausencia de uso medida ni por una inspección superficial. No hay datos suficientes para declarar inútiles módulos completos.

No mezclar este trabajo con Living Identity PR150: esta rama sale de main actual y no requiere desplegar aquel borrador.
