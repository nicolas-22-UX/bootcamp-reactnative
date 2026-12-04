# Bitácora de rescate — Empresa de proyectos de software

> Escribe al menos 15 palabras por misión, con tus palabras y con datos de tu app
> (tu entidad, tus campos, lo que viste). Menciona algo de tu dominio: `proyectos`,
> `cliente`, `presupuesto` o `estado`. Las líneas que empiezan con ">" no cuentan.

## Misión 1

> ¿Qué propiedad de Flexbox estaba mal y cómo se veía la tarjeta antes y después?

El usuario observó las tarjetas de proyectos comprimidas a la izquierda. Cambié flex de contenido de 0 a 1 y confirmó que ahora se ven bien.

## Misión 2

> ¿Qué fallaba en la lista o el buscador y por qué importa la key?

El buscador de proyectos no actualizaba su estado al escribir; añadí onChangeText y el usuario confirmó que funciona. La key usa el id estable para identificar cada proyecto.

## Misión 3

> ¿Qué error de navegación encontraste y cómo lo detectaste?

Al ejecutar type-check observé que Detalle estaba declarado sin parámetros aunque recibe el id del proyecto. Corregí el tipo y el usuario confirmó el detalle y el panel.

## Misión 4

> ¿Por qué la estrella no reaccionaba (o reaccionaba mal)? ¿Qué regla de Zustand se rompía?

El store mutaba el arreglo de proyectos favoritos con push y conservaba su referencia. Usé un arreglo nuevo; el usuario confirmó que el otro favorito permanece al desmarcar.

## Misión 5

> ¿Qué hacía mal TanStack Query y cómo lo comprobaste?

La caché compartía una clave para todos los detalles de proyectos. Incluí el id en la clave y el usuario confirmó los detalles desde la lista y Favoritos.

## Misión 6

> ¿Qué dejaba pasar el formulario? Escribe el registro que creaste.

El presupuesto llegaba como texto y la validación esperaba un número. Lo convertí antes de validar; el usuario confirmó en la lista Portal demo, cliente Cliente ficticio, presupuesto 700, estado en desarrollo.

## Misión 7

> ¿Por qué se perdían los favoritos al recargar?

La persistencia seleccionaba limpiar en vez de los ids de proyectos favoritos. Cambié partialize para guardar los ids y el usuario confirmó que el favorito permanece tras recargar.

## Misión 8

> Describe el flujo 401 → refresh → reintento tal como lo viste en tu API.

Al entrar a Proyectos, la lista no cargaba. Vi que la API respondía 401, el refresh daba 200 y el reintento volvía a dar 401. Después de agregar Bearer, vi los proyectos en Firefox.

## Misión 9

> Jefe final: ¿qué hiciste para que tu app resistiera la API hostil?

Activé tres reintentos automáticos para las consultas de proyectos y mantuve el refresh de tokens. El usuario abrió siete ventanas: algunas mostraron una carga breve y después la app siguió normal.
