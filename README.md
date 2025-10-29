# Pokédex y Combate Pokémon (API)

Proyecto Node.js + Express + SQLite que implementa:

- CRUD de Pokémon base y Movimientos.
- Relación Pokémon-Movimiento (máx 4 por Pokémon).
- Consultas:
  - Movimientos posibles de un Pokémon (por tipo).
  - Pokémons que comparten un mismo movimiento.
- Motor de combate por turnos con estado persistente y cálculo de daño.

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
npm install
```

La base SQLite se crea y migra automáticamente en `config/connecDb.js` al iniciar la app o al correr los tests. El archivo de BD se guarda en `model/pokemon.db`.

## Scripts

- Desarrollo (con recarga):
  ```bash
  npm start
  ```
- Tests (Jest + Supertest):
  ```bash
  npm test
  ```

## Ejecutar el servidor

```bash
npm start
```
La API queda disponible en `http://localhost:3000/api`.

### Documentación Swagger (OpenAPI)

- UI: `http://localhost:3000/api-docs`
- Puerto por defecto: `3000`
- Para cambiar el puerto, establece la variable de entorno `PORT` antes de iniciar:

```bash
PORT=4000 npm start
# Swagger quedará en http://localhost:4000/api-docs
```

## Quickstart (cURL)

Ejecuta este flujo mínimo en una terminal (con el servidor levantado):

```bash
# 1) Crear un movimiento
curl -s -X POST http://localhost:3000/api/movimientos \
  -H 'Content-Type: application/json' \
  -d '{
    "nombre": "Ascuas-quick",
    "poder": 40,
    "tipo": "fuego"
  }'

# 2) Crear un pokémon
curl -s -X POST http://localhost:3000/api/pokemon \
  -H 'Content-Type: application/json' \
  -d '{
    "nombre": "Pikachu-quick",
    "nivel": 12,
    "tipo": "electrico",
    "ps_actuales": 30,
    "ps_totales": 35,
    "ataque_base": 55,
    "defensa_base": 40,
    "atq_esp_base": 50,
    "def_esp_base": 50,
    "velocidad_base": 90
  }'

# 3) Listar pokémon
curl -s http://localhost:3000/api/pokemon | jq .
```

## Endpoints principales

- Pokémon
  - GET `/api/pokemon`
  - GET `/api/pokemon/:id`
  - POST `/api/pokemon`
  - PUT `/api/pokemon/:id`
  - DELETE `/api/pokemon/:id`

- Movimientos
  - GET `/api/movimientos`
  - GET `/api/movimientos/:id`
  - POST `/api/movimientos`
  - PUT `/api/movimientos/:id`
  - DELETE `/api/movimientos/:id`

- Relación Pokémon-Movimiento
  - PUT `/api/pokemonMovimiento/:id`  (Body: `idMovimiento`, `slot: 1..4`)
  - DELETE `/api/pokemonMovimiento/:id` (Body: `idMovimiento`, `slot`)

- Consultas
  - GET `/api/movimientos/list-movimientos?nombre=<pokemon>`
  - GET `/api/movimientos/list-pokemon-wich-movimiento?nombre=<movimiento>`

- Combate
  - GET `/api/combate` (lista de combates)
  - POST `/api/combate` (Body: `oponente1`, `oponente2` por nombre). Crea combate y devuelve vidas iniciales.
  - PUT `/api/combate/:id` (Body opcional: `ataque1`, `ataque2`). Aplica turno(s), actualiza vidas y estado.

## Cómo funciona el proyecto (visión general)

- API en Express con capas de `routes` → `validators` → `controllers` → `model` (SQLite3).
- La conexión SQLite se inicia al arrancar la app; en tests usa BD en memoria.
- Validaciones con `express-validator` aseguran tipos y rangos (p. ej. `nivel` 1..100, `slot` 1..4, `tipo` ∈ {acero,fuego,electrico}).
- Documentación OpenAPI accesible en `/api-docs` (Swagger UI) para explorar y probar endpoints.

## Probar con los archivos HTTP (carpeta `http/`)

Recomendado con la extensión "REST Client" (VS Code) u otra herramienta similar.

1) Crea movimientos válidos

```http
POST http://localhost:3000/api/movimientos
Content-Type: application/json

{
  "nombre": "Ascuas-001",
  "poder": 40,
  "tipo": "fuego"
}
```

2) Crea pokémon válidos (usa nombres únicos para evitar la restricción UNIQUE)

```http
POST http://localhost:3000/api/pokemon
Content-Type: application/json

{
  "nombre": "Pikachu-001",
  "nivel": 13,
  "tipo": "electrico",
  "ps_actuales": 30,
  "ps_totales": 35,
  "ataque_base": 55,
  "defensa_base": 40,
  "atq_esp_base": 50,
  "def_esp_base": 50,
  "velocidad_base": 90
}
```

3) Relación Pokémon-Movimiento (archivo `pokemonMovimiento.http`)

- Asignar un movimiento a un Pokémon en un `slot` (el `id` del pokémon va en el path):

```http
PUT http://localhost:3000/api/pokemonMovimiento/{id}
Content-Type: application/json

{
  "idMovimiento": 11,
  "slot": 3
}
```

- Eliminar un movimiento del `slot`:

```http
DELETE http://localhost:3000/api/pokemonMovimiento/{id}
Content-Type: application/json

{
  "idMovimiento": 11,
  "slot": 3
}
```

4) Combate (archivo `combate.http`)

- Crear combate por nombres:

```http
POST http://localhost:3000/api/combate
Content-Type: application/json

{
  "oponente1": "Mawile",
  "oponente2": "Pikachu-001"
}
```

- Aplicar turnos:

```http
PUT http://localhost:3000/api/combate/{id}
Content-Type: application/json

{
  "ataque1": "Puño de bala",
  "ataque2": "Chispa"
}
```

### Orden sugerido de ejecución

1. Crear movimientos.
2. Crear pokémon.
3. Asignar movimientos a pokémon (`pokemonMovimiento`).
4. Ejecutar combate.

### Errores comunes y cómo evitarlos

- 500 al crear Pokémon: suele ser por `nombre` duplicado (restricción UNIQUE) o por violar checks (p. ej. `ps_actuales <= ps_totales`). Usa nombres únicos y valores válidos.
- 400 en `pokemonMovimiento`: asegúrate de enviar `idMovimiento` y `slot` en el body, y poner el `id` del Pokémon en el path.
- `tipo` de movimiento debe ser uno de: `acero`, `fuego`, `electrico`.

## Cálculo de daño

En `utils/DañoVersus.js`:
- `danoVersus(pokemon, movimiento, oponente)` aplica la fórmula solicitada con `Random` 85-100 y efectividad por tipo (acotada a algunos tipos para pruebas: acero, fuego, eléctrico).
- La aplicación del daño y la transición de estado se realizan en `utils/combate.realizarTurno` y el controlador de combate.

## Datos mínimos para pruebas

- Tipos soportados en validaciones: `acero`, `fuego`, `electrico`.
- Asegúrate de crear movimientos de esos tipos y asignarlos a tus Pokémons antes de iniciar un combate.

## Estructura

- `app.js`: arranque del servidor.
- `config/`: conexión y migraciones SQLite.
- `routes/`, `controllers/`, `model/`: capas de la API.
- `validators/`: validación con `express-validator`.
- `utils/`: utilidades de daño y combate.
- `http/`: colecciones de requests para probar con extensiones tipo REST Client.
- `test/`: tests unitarios/integración con Jest + Supertest.

## Ejecutar pruebas

```bash
npm test
```
Los tests se ejecutan en serie (`--runInBand`) y usan la misma BD SQLite del proyecto. Cada test crea datos con nombres únicos para evitar colisiones.

### Ejecutar pruebas por archivo (recomendado si hay intermitencias)

Puedes ejecutar suites individuales así:

```bash
npm test -- test/pokemon.test.js
npm test -- test/movimientos.test.js
npm test -- test/pokemonMovimiento.test.js
npm test -- test/combate.test.js
npm test -- test/consultas.test.js
```

También puedes filtrar por patrón:

```bash
npm test -- consultas
```

### Nota sobre intermitencias

Por un motivo aún no identificado, al ejecutar todos los tests con `npm test` de forma conjunta, en ocasiones los tests pasan y luego dejan de pasar. Mientras se investiga el origen, como mitigación se recomienda:

- Ejecutar las suites por separado (ver comandos anteriores).
- Reintentar la ejecución de la suite que falle.

## Notas

- Si deseas reiniciar la BD, borra el archivo `model/pokemon.db` con la app detenida. Al iniciar, se recreará con el esquema.
- Puedes ampliar la tabla de efectividades en `utils/DañoVersus.js` si necesitas más tipos.
