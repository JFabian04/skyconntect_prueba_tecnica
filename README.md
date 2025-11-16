# SkyConnect Explorer

Aplicación técnica que muestra búsqueda, paginación y detalle de aeropuertos.  
## Para la evaluación se recomienda ejecutar la versión de producción (`build` + `start`)
---

## Advertencia importante sobre consumo de API

**AviationStack tiene un límite bajo de peticiones en el plan actual.  
Por este motivo, el servidor debe iniciarse UNA SOLA VEZ durante la evaluación.  
Cada reinicio borra la caché en memoria y generará nuevas peticiones a la API externa, agotando rápidamente la cuota.
Lo cuál puede terminar el alance de la API Externa y no permitir el correcto uso de la app.**

---

## Requisitos mínimos
- Node.js: v22.x recomendados  
- npm: 10.x  
- Plataforma: Windows, macOS o Linux (probado localmente en Windows)

---

## Instalación

Instalar dependencias:

```bash
npm install
```

---

## Ejecución

### 1. Compilar la aplicación

```bash
npm run build
```

### 2. Iniciar en modo producción (solo una vez)

```bash
npm start
```

Ejecutar en un puerto diferente:

```bash
PORT=puerto npm start
```

La aplicación quedará disponible en:

```
http://localhost:3000
```

---

## Notas importantes sobre la API externa y la caché

El endpoint local `/api/airports` (API de Aviationstack) utiliza una caché en memoria:

- Duración por defecto: 1 hora  
- Si la caché está vacía, la primera solicitud puede descargar y almacenar el catálogo desde AviationStack, consumiendo cuota.  
- Cada reinicio del servidor borra la caché, lo que generará nuevas solicitudes externas.  
- Por esto es fundamental iniciar el servidor una sola vez durante la evaluación.

### Variables de entorno (opcional)

```
NEXT_PUBLIC_AVIATIONSTACK_KEY=tu_api_key
```

---

## Tests

Ejecutar pruebas:

```bash
npm run test
```

---

## Errores y logs

- Durante la primera carga pueden aparecer mensajes como:  
  `Caché actualizado con N aeropuertos`
- Si la API externa rechaza solicitudes por límite de uso, aparecerán errores 429.

---

## Consejos de evaluación

- Ejecutar `npm run build` + `npm start` una sola vez.  
- No reiniciar el servidor para evitar consumo doble o triple de la cuota externa.  
- Navegar por las páginas principales con la caché ya inicializada.
