# Pharma Ecommerce Challenge

Implementación de un flujo mínimo de ecommerce en Angular 20 con enfoque en arquitectura escalable, SSR, performance, SEO técnico y reutilización de componentes.

## Autor

Brigitte Vilca

## Descripción

La solución cubre:

- Listado inicial de productos con data mock.
- Navegación hacia la Product Detail Page (PDP).
- PDP con galería, pricing, selector de variantes, descripción extendida y carrusel de relacionados.
- Carrito local en memoria con drawer lateral.
- Estados simulados de loading y error.
- Tracking base de analítica para `view_item` y `add_to_cart`.

## Requisitos

- Node.js: `^20.19.0`, `^22.12.0` o `^24.0.0`.
- npm: versión incluida con una instalación compatible de Node.js.

Este proyecto usa Angular `20.3.x`. La compatibilidad de Node.js fue validada contra la documentación oficial de Angular:

- Angular Version Compatibility: https://angular.dev/reference/versions

## Instalación

1. Clonar el repositorio.
2. Entrar a la carpeta del proyecto.
3. Instalar dependencias:

```bash
npm install
```

## Ejecución del proyecto

### Desarrollo

```bash
npm start
```

La aplicación quedará disponible en:

```bash
http://localhost:4200
```

### Build de producción

```bash
npm run build
```

### Ejecutar SSR local

Primero compilar:

```bash
npm run build
```

Luego levantar el servidor SSR:

```bash
npm run serve:ssr:pharma-ecommerce-challenge
```

## Scripts disponibles

```bash
npm start
npm run build
npm run watch
npm test
```

## Estructura de la solución

```text
src/app
├── core
│   ├── analytics        # Capa transversal para tracking y dataLayer
│   ├── config           # Tokens y configuración compartida
│   ├── layout           # Shell, header, footer, breadcrumb
│   └── seo              # Metadata, canonical y JSON-LD
├── data-access
│   ├── mocks            # Data mock del challenge
│   └── products         # Servicio mock y abstracción repository
├── features
│   ├── cart             # Store y drawer del carrito local
│   ├── catalog          # Vista inicial de productos
│   └── product-detail   # PDP, facade y componentes relacionados
├── shared
│   ├── components       # Componentes reutilizables de UI
│   └── models           # Tipos e interfaces del dominio
```

## Decisiones de arquitectura

### Separación por capas

La aplicación se separó en `core`, `data-access`, `features` y `shared` para evitar acoplamiento entre vistas, infraestructura y componentes reutilizables.

### Repository pattern sobre data mock

Aunque el challenge no requiere backend real, se definió una abstracción `ProductRepository` para que la fuente de datos pueda cambiar en el futuro sin impactar las features.

### Componentes standalone

Se utilizó Angular standalone para reducir fricción de módulos, facilitar lazy loading y mantener los componentes más encapsulados.

### Estado local del carrito con signals

El carrito se resolvió con un store en memoria basado en `signal`, `computed` y actualizaciones inmutables, suficiente para el alcance actual y fácil de extender a persistencia local o integración backend.

### Carga reactiva de PDP con `rxResource`

La PDP se estructuró con un facade reactivo para desacoplar la pantalla de la obtención de datos y dejar la lógica lista para crecer sin contaminar el componente de página.

## Optimizaciones implementadas de performance

- Lazy loading por rutas para `catalog`, `shell` y `product-detail`.
- Server Side Rendering para la PDP.
- Hidratación del cliente con `provideClientHydration`.
- `ChangeDetectionStrategy.OnPush` en componentes de presentación.
- Uso de `signals`, `computed` y `rxResource` para render más predecible.
- Imágenes principales con `NgOptimizedImage`.
- Imagen hero de la PDP marcada como prioritaria para favorecer LCP.
- Estados de loading desacoplados para evitar parpadeos bruscos.
- `eventCoalescing` en la configuración de Angular.
- Reutilización de componentes para reducir duplicación de markup y estilos.

## Cómo se estructuró la solución para escalar

- La capa `data-access` permite reemplazar mocks por API real sin tocar la UI principal.
- Los modelos de dominio centralizan contratos y facilitan consistencia entre catálogo, PDP y carrito.
- La capa `shared/components` concentra piezas reutilizables como precios, badges, iconografía de tarjetas, accordions, skeletons y selectors.
- La PDP se apoyó en un facade para mantener la vista declarativa y mover lógica de orquestación fuera del componente.
- El SEO y analytics viven en `core` para no mezclarse con las features.
- Se preparó una base apta para multimarcas mediante tokens, componentes desacoplados y una jerarquía que puede absorber tematización futura.

## Estados simulados

### Loading

La carga se simula con `delay` en el servicio mock y se representan skeletons tanto en catálogo como en PDP.

### Error

El catálogo permite simular error por query param y la PDP resuelve fallback visual cuando el producto no existe o falla la carga.

## SEO técnico implementado

- Uso de encabezados semánticos en las vistas principales.
- `title` y `meta description` dinámicos en PDP.
- Etiquetas Open Graph y Twitter.
- `canonical` dinámico.
- JSON-LD tipo `Product`.
- SSR para mejorar discoverability y entrega inicial de HTML.

## Tracking implementado

Se implementó tracking básico desacoplado con `dataLayer.push(...)` mediante un `AnalyticsService`:

- `view_item` al visualizar una PDP.
- `add_to_cart` al agregar un producto desde catálogo o PDP.

## Limitaciones actuales

- El carrito usa estado en memoria y no persiste entre recargas.
- No hay integración con backend real.
- No se incorporaron tests automatizados como parte de este alcance.
- El buscador actual está trabajado solo a nivel visual.

## Preguntas obligatorias

### 1. ¿Qué decisiones tomaste para mejorar la performance en esta página?

Tomé varias decisiones orientadas a reducir costo de render y mejorar la carga inicial. La primera fue dividir la aplicación con lazy loading por rutas, de modo que el usuario no descargue desde el inicio código que todavía no necesita. La segunda fue habilitar SSR e hidratación, especialmente útil en la PDP porque mejora el tiempo de entrega del HTML inicial y ayuda tanto a SEO como a percepción de velocidad.

En la UI usé `ChangeDetectionStrategy.OnPush`, `signals`, `computed` y `rxResource` para tener un flujo reactivo más controlado y menos renders innecesarios. También usé `NgOptimizedImage`, definí tamaños explícitos de imágenes y marqué la imagen principal de la PDP como prioritaria para favorecer LCP. Finalmente, incorporé skeletons y separación clara de estados para mejorar la percepción de carga mientras llegan los datos mock.

### 2. ¿Cómo estructurarías esta solución para soportar múltiples marcas con diferentes estilos?

La estructuraría sobre tres capas: dominio, presentación y tema. El dominio debería mantenerse estable y no depender de una marca puntual; ahí vivirían productos, precios, variantes, analytics y SEO. Luego, la capa de presentación reutilizaría los mismos componentes pero leyendo tokens visuales y reglas de branding desde una capa de tematización.

Para ello usaría design tokens centralizados, por ejemplo colores, tipografías, radios, spacing y sombras, expuestos como CSS variables o mediante un sistema de theming por marca. También separaría assets, copies y configuraciones por brand. En un siguiente paso podría incorporar un `BrandConfig` por inyección, o incluso un layout shell por marca, manteniendo las features intactas.

### 3. Si esta página presenta problemas de LCP en producción, ¿cómo lo abordarías?

Primero identificaría cuál es el elemento que está generando el LCP. Para eso revisaría métricas de producción y haría pruebas en el navegador para entender si la demora viene de la imagen principal, del CSS, del JavaScript inicial, de las fuentes o del tiempo de respuesta del servidor.

Después atacaría la causa específica. Si el LCP es la imagen principal, optimizaría su peso, formato, dimensiones, caché y prioridad de carga. Si el problema viene por recursos que bloquean el render, reduciría CSS crítico, diferiría recursos secundarios y revisaría si está llegando demasiado JavaScript antes de pintar el contenido principal. También validaría que el SSR realmente entregue el contenido útil desde el inicio y que la hidratación no esté afectando la experiencia visible.

### 4. ¿Cómo evitarías que eventos de Analytics se disparen múltiples veces en una SPA?

Lo principal es desacoplar el tracking de la vista y centralizarlo en un servicio con reglas explícitas de duplicación. En esta solución ya se trabajó con un `AnalyticsService` y un adaptador de `dataLayer`, evitando disparos directos y dispersos desde muchos componentes.

Para `view_item`, aplicaría una clave única por producto y contexto de navegación para impedir duplicados ante rerenders, rehidratación o cambios de estado internos que no representan una nueva vista real. Para eventos como `add_to_cart`, el disparo debe ocurrir solo en la acción del usuario y no en efectos reactivos derivados. En producción complementaría esto con contratos de evento, tests de tracking y observabilidad en GTM/GA4.

### 5. ¿Qué consideraciones SEO tendrías en cuenta para esta página en un entorno real?

Tendría cuidado con tres capas: indexabilidad, metadata y calidad del contenido. A nivel técnico, validaría SSR estable, `canonical` correcto, metadatos únicos y JSON-LD de `Product`. También me aseguraría de que la URL sea limpia, que no existan versiones duplicadas indexables y que las respuestas del servidor respeten códigos HTTP correctos.

A nivel de contenido, reforzaría copy útil, nombres de producto consistentes, atributos `alt`, headings jerárquicos y contenido enriquecido real para la descripción larga. Finalmente, trabajaría performance como parte de SEO, porque LCP, CLS y estabilidad visual impactan tanto en experiencia como en posicionamiento.

## Notas finales

La solución fue pensada para responder al alcance del challenge priorizando arquitectura, escalabilidad, performance y criterio técnico por encima de una implementación e-commerce completa de producción.
