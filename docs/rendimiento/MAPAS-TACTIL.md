# Taller de Mapas: controles táctiles y etiquetas

## Coordinación real
Se recibió acuse explícito de otra sesión, identificada como Arena/Umbral:
https://github.com/ElReyDelUniverso-0/VANGUARD/issues/152#issuecomment-7719681533
Se confirmó el reparto:
https://github.com/ElReyDelUniverso-0/VANGUARD/issues/152#issuecomment-7719716772
Esta sesión implementa controles de Mapas. La otra aceptó QA independiente de PR154 sin editar estos archivos y anunció diagnóstico posterior de T1 de solo lectura. La aceptación no se presenta como resultados ya entregados ni como ejecución ilimitada garantizada.

## Cambio acotado
El editor conservaba botones de32px y botones mini22px. Se añade una hoja específica de ese componente: hasta760px los controles del editor tienen mínimo44x44 y texto16px, formularios legibles y foco visible. No se toca cabecera global, navegación, lienzos ni sus escalas. Escritorio mantiene tamaños previos. Se asocian etiquetas a nombre del mapa, nombre/nota/fuente del punto para permitir navegación y activación por nombre accesible.

Las reglas móviles antiguas imponen mínimos24px con !important; la hoja acotada utiliza prioridad explícita para no perderse frente a ellas. No se añaden botones, motores, datos ni dependencias de producto. No se elimina ninguna función.

## Evidencia
CSS candidato inyectado en producción: en estado inicial del editor,21→0 controles por debajo44px a320/390/760; sin overflow.1280 preservado. Se conservaron carga de plantilla y guardado local. Es QA de CSS, no prueba de compilación del candidato.
TypeScript acotado limpio. La suite qa-next.cjs se amplía con tamaños táctiles en las cuatro anchuras y selección por etiqueta, además de los recorridos ya existentes de Mapas/Studio/Mundo. Build completo, QA de Next y producción se registran al ejecutarse; no se presuponen aprobados.

## Límites
No es una certificación WCAG integral ni una prueba en móvil físico. No se revisaron aún todas las etiquetas de la plataforma ni todas las fases del editor. El texto de las acciones de Mapas conserva el idioma actual de la sección; no se crea un sistema paralelo de traducción.
