# Hoja de Ruta Full Stack JavaScript — v2
### Proyecto "Finanzas Personales" — con correcciones de revisión de mentor

**Disponibilidad asumida:** 2–4 h/día (L–V) + 4–6 h (sáb/dom) ≈ 18–26 h/semana.
**Duración total estimada:** ~16–18 meses (subió respecto a v1 porque se agregaron TypeScript, UX/UI, seguridad avanzada y CSS como bloques propios, no como notas al margen).

---

## 0. Qué cambió respecto a la v1 (resumen ejecutivo)

**Incorporado tal cual lo propuso el mentor:**
- CSS/estilos como fase propia antes de React.
- Seguridad web (Helmet, rate limiting, CORS en profundidad) integrada en la fase de autenticación.
- Base de datos de pruebas y seeding en la fase de testing.
- Debugging profesional (debugger de VS Code, Chrome DevTools, React DevTools) mencionado explícitamente, no implícito.
- Pre-commit hooks (Husky + lint-staged) junto a CI/CD.
- Arquitectura de carpetas en frontend y optimización de renderizado (`useMemo`, `useCallback`, `React.memo`) en la fase de React avanzado.
- **Nueva fase de UX/UI y diseño de producto**, agregada a tu pedido, antes de tocar React.

**Incorporado con ajuste de momento (justificación abajo, en cada fase):**
- TypeScript: sí, pero después del refactor a capas, no antes.
- ORM (Prisma): pasa a apéndice de extensiones opcionales, no fase obligatoria.
- Swagger/OpenAPI: pasa a nota opcional dentro de la fase de refactor.
- Logging estructurado (Winston/Pino) y Sentry: se mueven a la fase de deployment, cuando hay algo real que monitorear.
- Índices y `EXPLAIN ANALYZE`: el concepto básico entra en el diseño del esquema (Fase 4); el análisis real de rendimiento se hace cuando hay volumen de datos (Fase 18).
- Multiusuario: el **esquema** se diseña pensando en múltiples usuarios desde la Fase 4, pero **roles y permisos completos** siguen siendo una fase separada más adelante, porque mezclar autorización compleja con el momento de aprender React habría sido un error de secuencia.

**Movido a apéndice de "extensiones opcionales" (no fases obligatorias, para no inflar el plan a 3 años):**
- Transacciones recurrentes, importación de CSV, exportación a PDF, multi-moneda, notificaciones, múltiples cuentas.
- Migración a ORM.
- Documentación con Swagger.

**Tratado como hábito transversal, no como fase:**
- Leer código ajeno (recomendación recurrente cada 1–2 meses).
- Refactorización continua (no solo en la Fase 6).

---

## 1. Mapa de versiones actualizado

| Versión | Fase | Qué hace |
|---|---|---|
| v0.1 | 1 | CLI en JS puro: CRUD de transacciones + saldo, persistencia en JSON |
| v0.2 | 2 | Mismo CLI modularizado con Node.js |
| v0.3 | 3 | API REST con Express (persistencia aún en JSON) |
| v0.4 | 4 | API con PostgreSQL, esquema relacional que ya contempla `usuario_id` |
| v0.5 | 5 | Suite de tests (unitarios + integración) con base de datos de pruebas y seeding |
| v0.6 | 6 | Backend refactorizado en capas (routes/controllers/services/repositories) |
| v0.65 | 7 | Backend migrado a TypeScript + validación con Zod |
| v0.7 | 8 | Autenticación JWT + autorización básica + seguridad web (Helmet, rate limiting, CORS) |
| — | 9 | (sin código nuevo — wireframes y flujos de usuario en papel/Figma) |
| v0.75 | 10 | Sistema de diseño CSS/Tailwind aplicado sobre wireframes de la Fase 9 |
| v0.8 | 11 | Frontend en React consumiendo la API completa |
| v0.85 | 12 | Categorías, presupuestos, metas, Zustand, arquitectura de carpetas por feature |
| v0.9 | 13 | Dashboards con gráficas + optimización de renderizado |
| v0.92 | 14 | Dockerizado (API + Postgres + frontend) |
| v0.94 | 15 | CI/CD + pre-commit hooks |
| v0.96 | 16 | Desplegado en producción + logging estructurado + Sentry |
| v1.0 | 17 | Roles y permisos completos, panel de administración básico |
| v1.1 | 18 | Predicciones simples + optimización real de queries (índices, paginación) |
| v1.2 | 19 | IA con propósito real |

---

## 2. Progreso actual del proyecto — checklist detallado

Cada tarea marcada representa un entregable concreto del "Qué construir" de cada fase. La IA instructora usa esta sección para saber exactamente dónde estás.

### Leyenda
✅ Completada  ⬜ Pendiente  🔄 En progreso  ❌ No aplica todavía

---

### Fase 0 — Git y herramientas (✅ completada)

- ✅ Repositorio creado en GitHub (`finanzas-personales`)
- ✅ `.gitignore` configurado para Node.js
- ✅ README.md con descripción del proyecto
- ✅ Licencia agregada
- ✅ Primer commit realizado
- ⬜ Probar el debugger de VS Code con un breakpoint (aunque sea en un script simple)

📦 **Commit en este punto (ya realizado):** `chore: configuracion inicial del proyecto (README, .gitignore, licencia)`

---

### Fase 1 — v0.1: CLI en JavaScript puro (✅ completada)

**Archivo `src/index.js` — menú y lógica CRUD:**

| # | Tarea | Estado | Archivo |
|---|---|---|---|
| 1.1 | Menú principal con readline que se repite hasta "Salir" | ✅ | `index.js` |
| 1.2 | Opción 1: Registrar transacción (pide tipo, monto, descripción, fecha) | ✅ | `index.js` |
| 1.3 | Opción 2: Listar transacciones en tabla + ver saldo | ✅ | `index.js` |
| 1.4 | Opción 3: Editar transacción por ID | ✅ | `index.js` |
| 1.5 | Opción 4: Eliminar transacción por ID | ✅ | `index.js` |
| 1.6 | Opción 5: Salir guardando datos | ✅ | `index.js` |
| 1.7 | Opción 6: Exportar reporte mensual a .txt (adelantado de Fase 2) | ✅ | `index.js` |
| 1.8 | Estructura de datos: `{ id, tipo, monto, descripcion, fecha }` | ✅ | `index.js` |

**Archivo `src/storage.js` — persistencia:**

| # | Tarea | Estado | Archivo |
|---|---|---|---|
| 1.9 | Función `guardarDatos(datos)` escribe `data.json` con `fs/promises` | ✅ | `storage.js` |
| 1.10 | Función `cargarDatos()` lee `data.json`, crea archivo si no existe | ✅ | `storage.js` |
| 1.11 | Función `guardarReporte(nombre, contenido)` exporta a archivo de texto | ✅ | `storage.js` |

📦 **Commit en este punto (ya realizado):** `feat: Definicion del modelo y lista inicial de transacciones de prueba`

**Validaciones:**

| # | Tarea | Estado | Archivo |
|---|---|---|---|
| 1.12 | Validar que monto > 0 | ✅ | `transacciones.js` |
| 1.13 | Validar que tipo sea exactamente "ingreso" o "gasto" | ✅ | `transacciones.js` |
| 1.14 | Validar que fecha tenga formato válido (dd/mm/yyyy) y sea real | ✅ | `transacciones.js` |
| 1.15 | Validar que descripción no esté vacía | ✅ | `transacciones.js` |
| 1.16 | Mostrar mensajes de error claros cuando la validación falla (no crashear) | ✅ | `transacciones.js` |

📦 **Commit:** `feat: validaciones de entrada en CLI (monto, tipo, fecha, descripción)`

**Total Fase 1:** 16/16 tareas completas.

> ❕ **Nota de contexto:** La fecha se validó en formato `dd/mm/yyyy` (no `YYYY-MM-DD` como decía el plan original) porque resultó más natural para el usuario y la validación con regex y objeto Date funciona correctamente.

---

### Fase 2 — v0.2: Node.js y modularización (✅ completada)

| # | Tarea | Estado | Archivo |
|---|---|---|---|
| 2.1 | Separar lógica de ingresos | ✅ (unificado en `transacciones.js`) | `src/transacciones.js` |
| 2.2 | Separar lógica de gastos | ✅ (unificado en `transacciones.js`) | `src/transacciones.js` |
| 2.3 | Separar cálculo de balance en `src/balance.js` | ✅ | `src/balance.js` |
| 2.4 | Separar exportación de reportes en `src/reportes.js` | ✅ | `src/reportes.js` |
| 2.5 | `index.js` solo importa y orquesta los módulos | ✅ | `index.js` |
| 2.6 | Script `npm start` configurado en `package.json` | ✅ | `package.json` |
| 2.7 | Instalar `dotenv` y crear `.env` | ✅ | `.env` |
| 2.8 | Mover ruta del archivo de datos (`data.json`) a variable de entorno | ✅ | `.env` + `storage.js` |
| 2.9 | Agregar `.env` a `.gitignore` | ✅ | `.gitignore` |
| 2.10 | Exportar resumen mensual a `.csv` además de `.txt` | ✅ | `reportes.js` |
| 2.11 | Manejo de errores consistente en todos los módulos | ✅ | `storage.js` |
| 2.12 | Usar `fs/promises` en todo el proyecto (sin `fs` sync) | ✅ | `storage.js` |

**Total Fase 2:** 12/12 tareas completas.

📦 **Commits sugeridos (en orden):**
1. `refactor: separar lógica en módulos (transacciones, balance, reportes)` ✅
2. `chore: configurar dotenv y variables de entorno` ✅
3. `feat: exportar resumen mensual a CSV` ✅
4. `refactor: manejo de errores consistente en todos los módulos` ✅
📦 **Tag al completar:** `git tag -a v0.2 -m "CLI modularizado con Node.js"`

> **Observaciones del código (contexto para futuras fases/IA):**
> - **`src/transacciones.js` unifica ingresos y gastos** — se decidió no separar porque ambos comparten la misma lógica de validación y campos. Si en el futuro ingresos y gastos requieren campos distintos (ej. fuente de ingreso vs categoría de gasto), se separan en ese momento.
> - **Formato de fecha:** se cambió de `YYYY-MM-DD` a `dd/mm/yyyy` porque resulta más natural para el usuario en consola. La validación usa regex + objeto Date para verificar que la fecha existe realmente.
> - **Múltiples interfaces readline:** actualmente `index.js`, `transacciones.js` y `reportes.js` crean cada uno su propia instancia de `readline` sobre `stdin`. Esto funciona pero es frágil — idealmente debería haber una sola instancia compartida. Refactorizar cuando llegue la Fase 3 (API REST) o antes si causa problemas.
> - **Persistencia:** los módulos que modifican datos (`transacciones.js`) llaman directamente a `guardarDatos()` de `storage.js`. Esto funciona pero acopla la lógica de negocio con la persistencia — se refactorizará en Fase 6 (capas).
> - **`eliminarTransaccion`** devuelve el array actualizado y `index.js` lo reasigna (`baseDatos = await eliminarTransaccion(baseDatos)`). En `editarTransaccion` no hace falta porque muta los objetos directamente.

---

### Fase 3 — v0.3: Express y API REST (✅ completada)

| # | Tarea | Estado | Archivo |
|---|---|---|---|
| 3.1 | Instalar Express | ✅ | `package.json` |
| 3.2 | Endpoint `GET /transacciones` → 200 + JSON | ✅ | `src/index.js` |
| 3.3 | Endpoint `POST /transacciones` → 201 o 400 | ✅ | `src/index.js` |
| 3.4 | Endpoint `PUT /transacciones/:id` → 200 o 404 | ✅ | `src/index.js` |
| 3.5 | Endpoint `DELETE /transacciones/:id` → 204 o 404 | ✅ | `src/index.js` |
| 3.6 | Endpoint `GET /balance` → 200 + `{ saldo }` | ✅ | `src/index.js` |
| 3.7 | Middleware de errores global (responde 500 + JSON) | ✅ | `src/index.js` |
| 3.8 | Morgan para logging de requests HTTP | ✅ | `src/index.js` |
| 3.9 | Validación de body con express-validator o manual | ✅ | `src/middleware/validacion.js` |
| 3.10 | CORS básico configurado | ✅ | `src/index.js` |
| 3.11 | Exportar colección de Postman a `docs/` | ⬜ | `docs/finanzas-api.postman_collection.json` |
| 3.12 | Persistencia sigue siendo data.json (temporal) | ✅ | `src/storage.js` |

📦 **Commits sugeridos (en orden):**
1. `feat: instalar Express y crear servidor HTTP básico` ✅
2. `feat: implementar endpoints CRUD de transacciones` ✅
3. `feat: middleware de errores global y logging con morgan` ✅
4. `feat: validación de body y configuración CORS` ✅
📦 **Tag al completar:** `git tag -a v0.3 -m "API REST con Express"`

---

### Fase 4 — v0.4: SQL y PostgreSQL (🔄 en progreso)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 4.1 | Instalar PostgreSQL local o Neon/Supabase | ✅ | Neon cloud |
| 4.2 | Diseñar esquema en dbdiagram.io | ⬜ | `docs/esquema-bd.png` |
| 4.3 | Crear tabla `usuarios` con DDL del Apéndice D | ✅ | migración SQL |
| 4.4 | Crear tabla `transacciones` con DDL del Apéndice D | ✅ | migración SQL |
| 4.5 | Crear índice en `(usuario_id, fecha)` | ✅ | migración SQL |
| 4.6 | Insertar usuario de prueba (demo@test.com) | ⬜ | script seed |
| 4.7 | Instalar driver `pg` y configurar pool de conexiones | ⬜ | `src/db/pool.js` |
| 4.8 | Migrar endpoint GET /transacciones a PostgreSQL | ⬜ | `src/repositories/transaccionRepository.js` |
| 4.9 | Migrar POST /transacciones a PostgreSQL | ⬜ |  |
| 4.10 | Migrar PUT /transacciones/:id a PostgreSQL | ⬜ |  |
| 4.11 | Migrar DELETE /transacciones/:id a PostgreSQL | ⬜ |  |
| 4.12 | Migrar GET /balance a SQL (`SUM` con CASE) | ⬜ |  |
| 4.13 | Usar `usuario_id = 1` hardcodeado temporalmente | ⬜ |  |
| 4.14 | Usar parámetros preparados ($1, $2) para evitar SQL injection | ⬜ |  |

📦 **Commits sugeridos:**
1. `feat: crear esquema PostgreSQL (usuarios + transacciones + índices)` ⬜
2. `feat: migrar API de persistencia JSON a PostgreSQL` ⬜
3. `feat: balance con SQL SUM y parámetros preparados` ⬜
📦 **Tag al completar:** `git tag -a v0.4 -m "API con PostgreSQL"`

> **DDL de la base de datos creada en Neon:**
> ```sql
> CREATE TABLE usuarios (
>   id            SERIAL       PRIMARY KEY,
>   email         VARCHAR(255) UNIQUE NOT NULL,
>   password_hash VARCHAR(255) NOT NULL,
>   nombre        VARCHAR(100) DEFAULT '',
>   rol           VARCHAR(20)  DEFAULT 'usuario',
>   activo        BOOLEAN      DEFAULT true,
>   moneda_preferida VARCHAR(3) DEFAULT 'MXN',
>   zona_horaria  INTEGER      DEFAULT -6,
>   created_at    TIMESTAMP    DEFAULT NOW(),
>   updated_at    TIMESTAMP    DEFAULT NOW()
> );
>
> CREATE TABLE transacciones (
>   id            SERIAL        PRIMARY KEY,
>   usuario_id    INTEGER       NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
>   tipo          VARCHAR(10)   NOT NULL CHECK (tipo IN ('ingreso', 'gasto')),
>   monto         DECIMAL(12,2) NOT NULL CHECK (monto > 0),
>   descripcion   VARCHAR(255)  NOT NULL,
>   fecha         DATE          NOT NULL,
>   categoria_id  INTEGER,
>   notas         TEXT,
>   created_at    TIMESTAMP     DEFAULT NOW()
> );
>
> CREATE INDEX idx_transacciones_usuario_fecha
> ON transacciones(usuario_id, fecha);
> ```

---

### Fase 5 — v0.5: Testing (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 5.1 | Instalar Jest | ⬜ | `package.json` |
| 5.2 | Crear base de datos `finanzas_test` separada | ⬜ | SQL |
| 5.3 | Script de seed con 1 usuario + 10 transacciones de montos conocidos | ⬜ | `tests/seed.js` |
| 5.4 | Hook beforeEach/afterEach que resetea datos | ⬜ | `tests/setup.js` |
| 5.5 | Test unitario: `calculateBalance()` devuelve saldo correcto | ⬜ | `tests/unit/balance.test.js` |
| 5.6 | Test unitario: `validateTransaccion()` rechaza datos inválidos | ⬜ |  |
| 5.7 | Test unitario: `filterByMonth()` filtra por mes correcto | ⬜ |  |
| 5.8 | Test integración: GET /transacciones → 200 + array | ⬜ | `tests/integration/transacciones.test.js` |
| 5.9 | Test integración: POST /transacciones → 201 (válido) / 400 (inválido) | ⬜ |  |
| 5.10 | Test integración: GET /balance → `{ saldo: 650 }` con seed conocido | ⬜ |  |
| 5.11 | Test integración: DELETE /transacciones/:id → 204 +不再 aparece | ⬜ |  |
| 5.12 | `npm test` corre toda la suite | ⬜ | `package.json` |

📦 **Commits sugeridos:**
1. `test: configurar Jest, base de datos de pruebas y seed`
2. `test: tests unitarios de lógica de negocio (balance, validación, filtros)`
3. `test: tests de integración de endpoints CRUD`
📦 **Tag al completar:** `git tag -a v0.5 -m "Suite de tests automatizados"`

---

### Fase 6 — v0.6: SOLID y arquitectura por capas (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 6.1 | Crear carpeta `src/controllers/` | ⬜ | `src/controllers/transaccionController.js` |
| 6.2 | Crear carpeta `src/services/` | ⬜ | `src/services/transaccionService.js` |
| 6.3 | Crear carpeta `src/repositories/` | ⬜ | `src/repositories/transaccionRepository.js` |
| 6.4 | Mover lógica de rutas a controllers | ⬜ |  |
| 6.5 | Mover lógica de negocio (cálculos, validaciones) a services | ⬜ |  |
| 6.6 | Mover acceso a datos (queries SQL) a repositories | ⬜ |  |
| 6.7 | Inyección de dependencias manual (pasar dependencias por constructor/parámetro) | ⬜ |  |
| 6.8 | Aplicar Single Responsibility: cada archivo hace una sola cosa | ⬜ |  |
| 6.9 | Tests de Fase 5 siguen pasando después del refactor | ⬜ |  |

📦 **Commits sugeridos:**
1. `refactor: crear capas controllers, services y repositories`
2. `refactor: migrar lógica de negocio y acceso a datos a nueva arquitectura`
📦 **Tag al completar:** `git tag -a v0.6 -m "Backend refactorizado en capas"`

---

### Fase 7 — v0.65: TypeScript + Zod (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 7.1 | Instalar TypeScript, configurar `tsconfig.json` con strict: true | ⬜ | `tsconfig.json` |
| 7.2 | Crear `src/types/index.ts` con interfaces: Transaccion, Usuario, DTOs, ApiResponse\<T\> | ⬜ | `src/types/index.ts` |
| 7.3 | Migrar entidades (types) primero | ⬜ |  |
| 7.4 | Migrar repositories | ⬜ |  |
| 7.5 | Migrar services | ⬜ |  |
| 7.6 | Migrar controllers | ⬜ |  |
| 7.7 | Migrar routes (último) | ⬜ |  |
| 7.8 | Instalar Zod, crear `src/schemas/transaccion.schema.ts` | ⬜ | `src/schemas/` |
| 7.9 | Crear `src/schemas/usuario.schema.ts` | ⬜ |  |
| 7.10 | Usar `z.infer<>` para derivar tipos de los esquemas | ⬜ |  |
| 7.11 | Reemplazar validaciones manuales por Zod en controllers | ⬜ |  |
| 7.12 | Tests siguen pasando después de cada migración | ⬜ |  |

📦 **Commits sugeridos:**
1. `feat: configurar TypeScript en el backend (tsconfig, tipos base)`
2. `feat: migrar entidades, repositories y services a TypeScript`
3. `feat: migrar controllers y routes a TypeScript`
4. `feat: agregar validación Zod con tipos derivados (z.infer)`
📦 **Tag al completar:** `git tag -a v0.65 -m "Backend migrado a TypeScript + Zod"`

---

### Fase 8 — v0.7: Autenticación y seguridad web (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 8.1 | Instalar bcrypt, jsonwebtoken | ⬜ | `package.json` |
| 8.2 | Endpoint `POST /auth/register` → crea usuario con password hasheado | ⬜ | `src/controllers/authController.js` |
| 8.3 | Endpoint `POST /auth/login` → valida credenciales, devuelve JWT | ⬜ |  |
| 8.4 | Middleware `authenticate` que verifica JWT en cada ruta protegida | ⬜ | `src/middleware/auth.js` |
| 8.5 | Agregar columna `rol` en tabla usuarios (ya incluida en DDL) | ⬜ | migración |
| 8.6 | Configurar Helmet (headers de seguridad HTTP) | ⬜ | `src/index.js` |
| 8.7 | Configurar express-rate-limit en /auth/login | ⬜ |  |
| 8.8 | Configurar CORS con origen explícito (no `*`) | ⬜ |  |
| 8.9 | Reemplazar `usuario_id` hardcodeado por el del JWT | ⬜ | controllers |
| 8.10 | Documentar en README qué protecciones de seguridad tiene la API | ⬜ | `README.md` |

📦 **Commits sugeridos:**
1. `feat: registro y login con JWT y bcrypt`
2. `feat: middleware de autenticación para rutas protegidas`
3. `feat: seguridad web (Helmet, rate limiting, CORS configurado)`
📦 **Tag al completar:** `git tag -a v0.7 -m "Autenticación JWT y seguridad web"`

---

### Fase 9 — UX/UI: wireframes (❌ no iniciada, sin código)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 9.1 | Leer las 10 heurísticas de usabilidad de Nielsen | ⬜ | — |
| 9.2 | Dibujar flujo de usuario: "registrar un gasto" en ≤ 3 pasos | ⬜ | papel / Figma |
| 9.3 | Wireframe de Login | ⬜ | `docs/wireframes/` |
| 9.4 | Wireframe de Dashboard (saldo + últimas transacciones + espacio gráficas) | ⬜ |  |
| 9.5 | Wireframe de Lista de transacciones (tabla + filtros + paginación) | ⬜ |  |
| 9.6 | Wireframe de Formulario de transacción (nueva/editar) | ⬜ |  |
| 9.7 | Wireframe de Categorías (listar + crear + editar) | ⬜ |  |
| 9.8 | Wireframe de Presupuestos (barra de progreso + alertas) | ⬜ |  |
| 9.9 | Wireframe de Metas de ahorro (tarjetas + progreso) | ⬜ |  |
| 9.10 | Wireframe de Configuración de perfil | ⬜ |  |
| 9.11 | Wireframe de Admin: usuarios | ⬜ |  |
| 9.12 | Documento `docs/ux-flows.md` describiendo flujos de usuario | ⬜ | `docs/ux-flows.md` |

📦 **Commit sugerido:** `docs: wireframes de todas las pantallas y flujos de usuario`
*(Esta fase no produce código, solo documentos. No lleva tag de versión.)*

---

### Fase 10 — v0.75: CSS + Tailwind (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 10.1 | Practicar Flexbox (Flexbox Froggy) | ⬜ | — |
| 10.2 | Practicar CSS Grid (Grid Garden) | ⬜ | — |
| 10.3 | Instalar Tailwind CSS y configurarlo | ⬜ | `tailwind.config.js` |
| 10.4 | Maqueta responsive de Login (375px y 1440px) | ⬜ | `maquetas/login.html` |
| 10.5 | Maqueta responsive de Lista de transacciones | ⬜ | `maquetas/lista.html` |
| 10.6 | Maqueta responsive de Dashboard | ⬜ | `maquetas/dashboard.html` |

📦 **Commits sugeridos:**
1. `feat: maqueta responsive de Login con Tailwind`
2. `feat: maquetas de Lista de transacciones y Dashboard`
📦 **Tag al completar:** `git tag -a v0.75 -m "Maquetas responsive con Tailwind CSS"`

---

### Fase 11 — v0.8: React fundamentos (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 11.1 | Crear proyecto con Vite | ⬜ | `frontend/` |
| 11.2 | Vista Login: formulario email + password, redirige a /dashboard | ⬜ | `frontend/src/pages/Login.jsx` |
| 11.3 | Vista Register: formulario email + password + confirmar | ⬜ | `frontend/src/pages/Register.jsx` |
| 11.4 | Vista Dashboard: tarjeta de saldo + últimas 10 transacciones | ⬜ | `frontend/src/pages/Dashboard.jsx` |
| 11.5 | Vista Lista: tabla paginada con editar/eliminar | ⬜ | `frontend/src/pages/Transacciones.jsx` |
| 11.6 | Vista Formulario: crear/editar transacción | ⬜ | `frontend/src/pages/TransaccionForm.jsx` |
| 11.7 | Manejo de JWT: guardar en localStorage, header Authorization | ⬜ | `frontend/src/services/auth.js` |
| 11.8 | Redirigir a login si el token expira | ⬜ |  |
| 11.9 | Estado loading (spinner) en cada vista | ⬜ |  |
| 11.10 | Estado error (alerta visual) en cada vista | ⬜ |  |
| 11.11 | Estado empty ("No hay transacciones") en cada vista | ⬜ |  |

📦 **Commits sugeridos:**
1. `feat: crear proyecto React con Vite y configurar rutas`
2. `feat: vistas de Login y Register con manejo de JWT`
3. `feat: Dashboard con saldo y últimas transacciones`
4. `feat: Lista paginada y Formulario de transacción`
5. `feat: estados de carga, error y vacío en todas las vistas`
📦 **Tag al completar:** `git tag -a v0.8 -m "Frontend React con CRUD completo"`

---

### Fase 12 — v0.85: React avanzado + categorías/presupuestos (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 12.1 | Tabla `categorias` en PostgreSQL (DDL en Apéndice D) | ⬜ | migración |
| 12.2 | Tabla `presupuestos` en PostgreSQL | ⬜ | migración |
| 12.3 | Tabla `metas_ahorro` en PostgreSQL | ⬜ | migración |
| 12.4 | Endpoints CRUD de categorías | ⬜ | backend |
| 12.5 | Endpoints CRUD de presupuestos | ⬜ | backend |
| 12.6 | Endpoints CRUD de metas | ⬜ | backend |
| 12.7 | React Router: navegación entre todas las vistas | ⬜ | frontend |
| 12.8 | Zustand store de auth (usuario + token) | ⬜ | `frontend/src/stores/authStore.js` |
| 12.9 | Zustand store de presupuestos | ⬜ |  |
| 12.10 | Carpetas por feature: `features/categorias/`, `features/presupuestos/` | ⬜ | frontend |
| 12.11 | CRUD de categorías con color e icono | ⬜ |  |
| 12.12 | Vista de presupuestos con barra de progreso | ⬜ |  |
| 12.13 | Alerta visual al 90% del presupuesto | ⬜ |  |
| 12.14 | Vista de metas con progreso circular | ⬜ |  |
| 12.15 | Custom hook `useCategorias()` | ⬜ | `frontend/src/hooks/` |
| 12.16 | Custom hook `usePresupuestos()` | ⬜ |  |
| 12.17 | Custom hook `useMetasAhorro()` | ⬜ |  |

📦 **Commits sugeridos:**
1. `feat: backend de categorías, presupuestos y metas (tablas + endpoints)`
2. `feat: frontend de categorías con CRUD y selector de color`
3. `feat: vista de presupuestos con barra de progreso y alerta al 90%`
4. `feat: vista de metas de ahorro con progreso circular`
5. `feat: Zustand stores y arquitectura de carpetas por feature`
📦 **Tag al completar:** `git tag -a v0.85 -m "Categorías, presupuestos y metas"`

---

### Fase 13 — v0.9: Dashboards y visualización (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 13.1 | Instalar Recharts (o Chart.js) | ⬜ | `package.json` |
| 13.2 | Query SQL: ingresos vs gastos agrupados por mes | ⬜ | backend |
| 13.3 | Query SQL: distribución de gastos por categoría | ⬜ | backend |
| 13.4 | Query SQL: evolución del balance en el tiempo | ⬜ | backend |
| 13.5 | Gráfica de barras: ingresos vs gastos por mes | ⬜ | frontend |
| 13.6 | Gráfica de pastel: distribución de gastos por categoría | ⬜ | frontend |
| 13.7 | Gráfica de línea: evolución del balance | ⬜ | frontend |
| 13.8 | Selector de rango de fechas que actualiza gráficas | ⬜ | frontend |
| 13.9 | `useMemo` en cálculos de transformación de datos | ⬜ | frontend |
| 13.10 | `React.memo` en componentes de gráfica | ⬜ | frontend |
| 13.11 | Verificar con React DevTools Profiler que las optimizaciones funcionan | ⬜ | — |

📦 **Commits sugeridos:**
1. `feat: queries SQL de agregación para dashboard (GROUP BY por mes)`
2. `feat: gráficas de ingresos vs gastos, distribución y evolución`
3. `feat: selector de rango de fechas que actualiza gráficas`
4. `perf: optimización con useMemo, React.memo y React DevTools Profiler`
📦 **Tag al completar:** `git tag -a v0.9 -m "Dashboard con visualizaciones"`

---

### Fase 14 — v0.92: Docker (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 14.1 | Crear `Dockerfile` para el backend (Node + TypeScript build) | ⬜ | `Dockerfile` |
| 14.2 | Crear `Dockerfile` para el frontend (Vite build + nginx) | ⬜ | `frontend/Dockerfile` |
| 14.3 | Crear `docker-compose.yml` con API + Postgres + Frontend | ⬜ | `docker-compose.yml` |
| 14.4 | Usar volúmenes para persistencia de datos de Postgres | ⬜ | `docker-compose.yml` |
| 14.5 | Variables de entorno en Docker (no hardcodeadas) | ⬜ | `.env.docker` |
| 14.6 | Agregar `.dockerignore` | ⬜ | `.dockerignore` |
| 14.7 | Probar: `docker compose up` y app funciona | ⬜ | — |
| 14.8 | Documentar pasos en README | ⬜ | `README.md` |

📦 **Commits sugeridos:**
1. `feat: Dockerfile para backend y frontend`
2. `feat: docker-compose con API + Postgres + Frontend`
📦 **Tag al completar:** `git tag -a v0.92 -m "Dockerizado"`

---

### Fase 15 — v0.94: CI/CD (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 15.1 | Configurar ESLint + Prettier | ⬜ | `.eslintrc.js` |
| 15.2 | Crear workflow de GitHub Actions: correr tests en cada push/PR | ⬜ | `.github/workflows/ci.yml` |
| 15.3 | Crear workflow: correr lint en cada push/PR | ⬜ |  |
| 15.4 | Cachear `node_modules` en el workflow | ⬜ |  |
| 15.5 | Instalar Husky | ⬜ |  |
| 15.6 | Instalar lint-staged | ⬜ |  |
| 15.7 | Configurar pre-commit hook: lint solo en archivos modificados | ⬜ |  |
| 15.8 | Probar: commit con error de lint es rechazado | ⬜ | — |
| 15.9 | Probar: PR con test roto es marcado como fallido en GitHub | ⬜ | — |

📦 **Commits sugeridos:**
1. `ci: configurar ESLint y Prettier con reglas estandar`
2. `ci: GitHub Actions para tests y lint automáticos`
3. `ci: Husky y lint-staged para pre-commit hooks`
📦 **Tag al completar:** `git tag -a v0.94 -m "CI/CD con GitHub Actions y Husky"`

---

### Fase 16 — v0.96: Deployment + logging + monitoreo (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 16.1 | Crear cuenta en Railway.app (o Render) | ⬜ | — |
| 16.2 | Crear base de datos PostgreSQL en Neon (gratuito) | ⬜ | — |
| 16.3 | Configurar variables de entorno en Railway (DATABASE_URL, JWT_SECRET, CORS_ORIGIN) | ⬜ | dashboard Railway |
| 16.4 | Subir backend a Railway | ⬜ | — |
| 16.5 | Crear cuenta en Vercel (o Netlify) | ⬜ | — |
| 16.6 | Configurar VITE_API_URL con URL del backend | ⬜ | dashboard Vercel |
| 16.7 | Subir frontend a Vercel | ⬜ | — |
| 16.8 | Probar login de punta a punta desde URL pública | ⬜ | — |
| 16.9 | Reemplazar Morgan por Pino (logging estructurado en JSON) | ⬜ | backend |
| 16.10 | Configurar niveles de log (info, warn, error) | ⬜ |  |
| 16.11 | Incluir requestId y usuario_id en cada log | ⬜ |  |
| 16.12 | Crear cuenta en Sentry (gratuito) | ⬜ | — |
| 16.13 | Integrar `@sentry/node` con DSN en `.env.production` | ⬜ | backend |
| 16.14 | Capturar uncaughtException y unhandledRejection | ⬜ |  |
| 16.15 | Probar: forzar error 500, verlo en Sentry | ⬜ | — |

📦 **Commits sugeridos:**
1. `feat: logging estructurado con Pino (formato JSON, niveles, requestId)`
2. `feat: integración de Sentry para error tracking en producción`
3. `docs: instrucciones de despliegue en README`
📦 **Tag al completar:** `git tag -a v0.96 -m "App desplegada en producción"`

---

### Fase 17 — v1.0: Roles y permisos (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 17.1 | Middleware `authorize('admin')` en Express | ⬜ | `src/middleware/authorize.js` |
| 17.2 | Middleware `authorize('usuario', 'admin')` para rutas compartidas | ⬜ |  |
| 17.3 | Ruta `/admin/usuarios` con tabla de usuarios | ⬜ | frontend + backend |
| 17.4 | Botón "Desactivar cuenta" en admin (setea activo = false) | ⬜ |  |
| 17.5 | Login rechaza usuarios desactivados | ⬜ | backend |
| 17.6 | Admin no puede desactivarse a sí mismo | ⬜ | backend |
| 17.7 | Ruta `/configuracion` con campos: nombre, moneda, zona horaria | ⬜ | frontend + backend |
| 17.8 | Sección "Cambiar contraseña" con validación (actual + nueva + confirmar) | ⬜ |  |
| 17.9 | Cada endpoint verifica aislamiento: usuario_id del token vs recurso | ⬜ | backend |
| 17.10 | Prueba con 3 cuentas: admin, user1, user2 — confirmar aislamiento total | ⬜ | — |

📦 **Commits sugeridos:**
1. `feat: middleware de autorización granular (authorize roles)`
2. `feat: panel de administración con gestión de usuarios`
3. `feat: configuración de perfil y cambio de contraseña`
📦 **Tag al completar:** `git tag -a v1.0 -m "Roles y permisos completos"`

---

### Fase 18 — v1.1: Predicciones y optimización (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 18.1 | Sección "Pronóstico del mes" en dashboard | ⬜ | frontend |
| 18.2 | Gasto actual: suma del mes en curso | ⬜ | backend |
| 18.3 | Gasto proyectado: (promedio diario) × (días restantes) | ⬜ | backend |
| 18.4 | Indicador visual: flecha verde/roja comparando con mes anterior | ⬜ | frontend |
| 18.5 | Columna "Estado" en vista de presupuestos: Normal / Alerta / Crítico | ⬜ | frontend |
| 18.6 | Alerta "Has gastado el X% y quedan Y días" al 70-90% | ⬜ | frontend |
| 18.7 | Alerta "Estás por exceder tu presupuesto" al > 90% | ⬜ | frontend |
| 18.8 | Paginación cursor-based: `GET /transacciones?cursor={id}&limit=20` | ⬜ | backend |
| 18.9 | Frontend: botones "Siguiente" / "Anterior" | ⬜ | frontend |
| 18.10 | Migrar de offset-based a cursor-based | ⬜ | backend |
| 18.11 | Ejecutar `EXPLAIN ANALYZE` en query del dashboard | ⬜ | — |
| 18.12 | Verificar que usa index scan, crear índice si falta | ⬜ | SQL |
| 18.13 | Medir tiempo antes/después del índice y documentar | ⬜ | `docs/` |

📦 **Commits sugeridos:**
1. `feat: pronóstico de gasto mensual (promedio diario × días restantes)`
2. `feat: recomendaciones por reglas con 3 estados (normal, alerta, crítico)`
3. `feat: paginación cursor-based en GET /transacciones`
4. `perf: optimización de queries con EXPLAIN ANALYZE e índices`
📦 **Tag al completar:** `git tag -a v1.1 -m "Predicciones y optimización de queries"`

---

### Fase 19 — v1.2: IA con propósito real (❌ no iniciada)

| # | Tarea | Estado | Archivo esperado |
|---|---|---|---|
| 19.1 | Elegir proveedor de LLM (OpenAI, Anthropic, etc.) y obtener API key | ⬜ | — |
| 19.2 | Backend: endpoint que recibe descripción, llama al LLM, devuelve categoría sugerida | ⬜ | backend |
| 19.3 | Caché por descripción (no llamar al LLM dos veces por el mismo texto) | ⬜ | backend |
| 19.4 | Rate limiter: máx 10 sugerencias/minuto por usuario | ⬜ | backend |
| 19.5 | UI: badge interactivo "¿Categoría sugerida: X?" con Confirmar / Cambiar | ⬜ | frontend |
| 19.6 | Botón "Generar resumen del mes" en dashboard | ⬜ | frontend |
| 19.7 | Backend envía datos agregados al LLM, recibe 2-3 párrafos | ⬜ | backend |
| 19.8 | Resumen se muestra en tarjeta en el dashboard | ⬜ | frontend |
| 19.9 | Prompt del LLM versionado y documentado en el código | ⬜ | backend |
| 19.10 | Contador de llamadas al LLM en el mes actual | ⬜ | backend |
| 19.11 | Deshabilitar features si se alcanza el límite del plan gratuito | ⬜ | backend |
| 19.12 | Log de cada llamada: costo estimado, tiempo de respuesta, modelo | ⬜ | backend |

📦 **Commits sugeridos:**
1. `feat: endpoint de categorización con LLM y caché por descripción`
2. `feat: UI de sugerencia de categoría (badge confirmar/cambiar)`
3. `feat: resumen mensual en lenguaje natural generado por LLM`
4. `feat: control de costos, límites y logging de llamadas al LLM`
📦 **Tag al completar:** `git tag -a v1.2 -m "IA con propósito real"`

---

## FASE 0 — Herramientas, Git y primeros hábitos de debugging

**Objetivo:** que Git, terminal y estructura de proyecto sean automáticos, y que desde el día 1 sepas que existe una alternativa a `console.log`.
**Duración:** 3–5 días. **Horas/día:** 1–2.

**Estudiar:**
- Terminal básica (`cd`, `ls`, `mkdir`, `mv`, `cat`).
- Git: `init`, `add`, `commit`, `log`, `branch`, `checkout`, `merge`, `.gitignore`.
- Crear repo en GitHub, README inicial, licencia.
- **Nuevo:** instala la extensión de debugger de Node en VS Code y aprende a poner un breakpoint, aunque hoy no tengas código complejo que debuggear. La idea es que el hábito exista antes de necesitarlo con urgencia.

**Ignorar por ahora:** rebase interactivo, git submodules, hooks avanzados de Git (los pre-commit hooks reales llegan en la Fase 15).

**Recursos gratuitos:**
- Git: git-scm.com/doc — libro "Pro Git" gratis en español.
- YouTube: freeCodeCamp — "Git and GitHub for Beginners".
- VS Code debugging: code.visualstudio.com/docs/editor/debugging (documentación oficial).

**Ejercicio:** crea el repo, con README explicando el objetivo del proyecto, `.gitignore` para Node, primer commit. Pon un breakpoint en un script de "hola mundo" en Node y observa las variables en el panel de debug — solo para perder el miedo a la herramienta.

**Cómo saber si dominas la fase:** creas una rama, haces cambios, commiteas con mensajes claros, haces merge sin buscar el comando en Google, y sabes dónde está el botón de "Run and Debug" en VS Code.

**Errores comunes:** commitear `node_modules`, mensajes de commit vagos, no usar ramas desde el día 1.

---

## FASE 1 — JavaScript (fundamentos reales)

**Objetivo:** dominar JavaScript como lenguaje, no memorizar métodos de arrays.
**Duración:** 5–6 semanas. **Horas/día:** 2–3 (L–V), 4–6 (fin de semana).

**Estudiar exactamente:**
- Tipos de datos, coerción, `==` vs `===`.
- Variables (`let`/`const`), scope, hoisting.
- Funciones, arrow functions, `this`.
- Arrays y objetos: `map`, `filter`, `reduce`, `find`.
- Destructuring, spread/rest.
- Closures, a fondo, con ejemplos propios.
- Callbacks → Promises → `async/await`, entendiendo el problema que cada uno resuelve, no solo la sintaxis del siguiente.
- Manejo de errores (`try/catch`).
- Módulos ES6 (`import`/`export`).
- JSON: `parse`/`stringify`.

**Ignorar por ahora:** DOM (no hay UI todavía), TypeScript (llega en Fase 7, con fundamento), frameworks.

**Recursos gratuitos (prioridad):**
- javascript.info (el mejor recurso gratuito que existe; también en español).
- MDN Web Docs — JavaScript Guide.
- YouTube: midudev (español, muy práctico), freeCodeCamp.

**Recursos de pago (opcionales):**
- "JavaScript: The Hard Parts" (Frontend Masters).
- Libro "Eloquent JavaScript" (también gratis en eloquentjavascript.net).

**Ejercicios:**
- Implementa tus propias versiones de `map`, `filter`, `reduce`.
- Simula un retraso con Promises y con `async/await`.
- 15–20 katas en CodeWars (7-6 kyu).

**Qué construir (v0.1):** script de Node con interacción vía menú en consola (readline):

  - **Estructura de cada transacción:**
    ```json
    { "id": 1, "tipo": "ingreso", "monto": 1500.00, "descripcion": "Salario", "fecha": "2026-01-15" }
    ```

  - **Menú principal (se repite hasta elegir "Salir"):**
    1. Registrar transacción → pide tipo, monto, descripción, fecha
    2. Listar transacciones → tabla con todas (id | tipo | monto | descripción | fecha)
    3. Ver saldo → muestra "Saldo actual: $XXXX.XX"
    4. Editar transacción → pide id, muestra datos actuales, permite cambiar cada campo
    5. Eliminar transacción → pide id, confirma con "¿Seguro? (s/n)", elimina
    6. Salir → guarda en data.json y termina

  - **Persistencia:** guardar en data.json después de cada operación (crear, editar, eliminar)

  - **Validaciones obligatorias:**
    - monto debe ser número positivo
    - tipo debe ser exactamente "ingreso" o "gasto"
    - fecha formato YYYY-MM-DD y fecha real
    - descripción no vacía
    - Si falla, muestra mensaje claro y vuelve a preguntar (no termina el programa)

**Cómo saber si dominaste la fase:** explicas un closure sin ver notas, entiendes por qué `async/await` es azúcar sintáctico sobre promesas, tu CLI funciona sin errores.

**Errores comunes:** usar `var`, callbacks anidados, no manejar errores async, confundir mutabilidad.

**Mini reto de cierre:** valida que no se pueda registrar un gasto con monto negativo o fecha inválida, con mensajes claros.

---

## FASE 2 — Node.js (el entorno)

**Objetivo:** entender Node más allá de "JS fuera del navegador": event loop, módulos, archivos.
**Duración:** 2–3 semanas. **Horas/día:** 2–3.

**Estudiar:** `fs` (sync vs async vs promises), `path`, `process`, npm (package.json, dependencias vs devDependencies, scripts), event loop (nivel conceptual), variables de entorno (`dotenv`).

**Ignorar por ahora:** streams avanzados, cluster module, worker threads.

**Recursos gratuitos:** nodejs.org/es/docs, YouTube midudev — serie Node.js, "The Node.js Handbook" de Flavio Copes.

**Ejercicios:** migra tu persistencia a `fs/promises`, agrega script npm, separa el código en módulos (`ingresos.js`, `gastos.js`, `balance.js`, `storage.js`).

**Qué construir (v0.2):** CLI modularizado, cada responsabilidad en su archivo, manejo de errores consistente, configuración en `.env`.

**Cómo saber si dominaste la fase:** explicas bloqueante vs no bloqueante con un ejemplo propio; tu código está limpiamente separado.

**Errores comunes:** mezclar `fs` sync/async sin razón, no ignorar `.env` en Git, funciones que hacen de todo.

**Mini reto de cierre:** exporta un resumen mensual a `.txt` o `.csv`.

---

## FASE 3 — Express y primera API REST (+ debugging real)

**Objetivo:** exponer tu lógica como API HTTP, y esta vez sí usar el debugger cuando algo falle, en vez de llenar el código de `console.log`.
**Duración:** 3–4 semanas. **Horas/día:** 2–3.

**Estudiar:** HTTP (métodos, status codes, headers) antes de Express; Express: routing, middlewares, `req`/`res`, manejo de errores centralizado, estructura routes/controllers, Postman/Thunder Client, CORS (concepto).
**Nuevo — debugging aplicado:** la primera vez que un endpoint no devuelva lo esperado, en vez de agregar `console.log` en cascada, pon un breakpoint en el controller y camina el código línea por línea con el debugger de VS Code. Es una regla, no una sugerencia, para esta fase en adelante.

**Ignorar por ahora:** GraphQL, WebSockets, arquitectura en capas estricta (Fase 6).

**Recursos gratuitos:** expressjs.com, YouTube midudev / HolaMundo (Fazt), roadmap.sh/backend (para contexto).

**Ejercicios:** API mínima de "notas" (CRUD) antes de tu proyecto real.

**Qué construir (v0.3):** API REST con los siguientes endpoints exactos:

  - `GET /transacciones` → 200 con `{ data: [...], total: number }`
  - `POST /transacciones` → body: `{ tipo, monto, descripcion, fecha }` → 201 con `{ data: {...} }` o 400 con `{ error: "mensaje" }`
  - `PUT /transacciones/:id` → body parcial → 200 con `{ data: {...} }` o 404 con `{ error: "no encontrada" }`
  - `DELETE /transacciones/:id` → 204 sin body o 404
  - `GET /balance` → 200 con `{ saldo: number }`

  - **Middleware:** error handler global que captura cualquier error y responde 500 con `{ error: "Error interno" }`; morgan para logging
  - **Persistencia:** se mantiene en data.json (se reemplaza en Fase 4)
  - **Postman:** exportar colección con todos los endpoints + ejemplos, guardar como `docs/finanzas-api.postman_collection.json`

**Cómo saber si dominaste la fase:** explicas qué hace cada middleware; probaste todos los endpoints y documentaste una colección de Postman en el repo; usaste el debugger al menos una vez para resolver un bug real, no solo como ejercicio.

**Errores comunes:** lógica de negocio dentro del callback de la ruta, no validar el body, códigos de estado incorrectos.

**Mini reto de cierre:** validación con `express-validator` o manual, respondiendo 400 con mensajes claros.

---

## FASE 4 — SQL y PostgreSQL (esquema pensado para multiusuario desde el día 1)

**Objetivo:** reemplazar el JSON por una base de datos relacional real, con un esquema que ya contemple múltiples usuarios aunque hoy solo exista uno.
**Duración:** 4 semanas. **Horas/día:** 2–3.

**Estudiar:** modelo relacional (tablas, PK/FK), diseño de esquema — **ahora incluyendo `usuarios` desde el inicio, con `usuario_id` como FK en `transacciones` desde esta fase, no desde la Fase 8**, SQL (`SELECT`, `WHERE`, `JOIN`, `GROUP BY`, `ORDER BY`, `INSERT`, `UPDATE`, `DELETE`), instalación de PostgreSQL local o servicio gratuito (Neon/Supabase), driver `pg`, migraciones (SQL plano o `node-pg-migrate`), transacciones (`BEGIN`/`COMMIT`).
**Nuevo — concepto básico de índices:** al crear cada tabla, decide qué columnas necesitarán índice (por ejemplo `usuario_id` y `fecha` en `transacciones`, porque son las que vas a filtrar constantemente). No necesitas optimizar todavía — solo entender que un índice existe y por qué se crea en columnas usadas en `WHERE`/`JOIN` frecuentes. El análisis de rendimiento real (`EXPLAIN ANALYZE`) llega en la Fase 18, cuando haya datos suficientes para que la diferencia sea medible.

**Ignorar por ahora:** ORMs (Prisma queda en el apéndice de extensiones opcionales — aprende SQL crudo primero para entender qué hace un ORM por debajo), índices avanzados (parciales, compuestos con orden específico), particionamiento, replicación.

**Recursos gratuitos:** SQLBolt (interactivo), postgresql.org/docs, YouTube midudev / freeCodeCamp — "PostgreSQL full course", node-postgres.com.

**Recursos de pago (opcional):** curso de SQL en Platzi o Udemy.

**Ejercicios:** diseña el esquema en dbdiagram.io (gratis) **incluyendo la tabla `usuarios` desde ahora**, escribe 15 queries manuales en `psql` antes de conectarlas a Express.

**Qué construir (v0.4):**

  - **DDL de tablas (ejecutar en orden):**
    ```sql
    CREATE TABLE usuarios (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      nombre VARCHAR(100) DEFAULT '',
      rol VARCHAR(20) DEFAULT 'usuario',
      activo BOOLEAN DEFAULT true,
      moneda_preferida VARCHAR(3) DEFAULT 'MXN',
      zona_horaria INTEGER DEFAULT -6,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE transacciones (
      id SERIAL PRIMARY KEY,
      usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('ingreso', 'gasto')),
      monto DECIMAL(12,2) NOT NULL CHECK (monto > 0),
      descripcion VARCHAR(255) NOT NULL,
      fecha DATE NOT NULL,
      categoria_id INTEGER,
      notas TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE INDEX idx_transacciones_usuario_fecha ON transacciones(usuario_id, fecha);
    ```

  - Insertar usuario de prueba: email "demo@test.com", password "demo1234"
  - API migrada: todos los endpoints leen/escriben en PostgreSQL usando driver `pg` con pool de conexiones
  - `usuario_id` hardcodeado a 1 (el usuario de prueba) hasta que exista auth real
  - Balance calculado con SQL: `SELECT SUM(CASE WHEN tipo='ingreso' THEN monto ELSE -monto END) as saldo FROM transacciones WHERE usuario_id = $1`

**Cómo saber si dominaste la fase:** escribes un JOIN y un GROUP BY sin copiar de un tutorial, entiendes por qué una FK evita datos huérfanos, y puedes explicar por qué diseñaste el esquema pensando en usuarios desde ahora aunque el login no exista todavía.

**Errores comunes:** no usar parámetros preparados (SQL injection), no manejar el pool de conexiones, diseñar el esquema sobre la marcha.

**Mini reto de cierre:** query que devuelva gasto total agrupado por mes de los últimos 6 meses, filtrando por `usuario_id`.

---

## FASE 5 — Testing (con base de datos de pruebas real)

**Objetivo:** aprender a probar lógica de negocio real, con una base de datos de pruebas separada, no contra tu base de desarrollo.
**Duración:** 2–3 semanas. **Horas/día:** 1.5–2.

**Estudiar:** unitarias vs integración, Jest (o Vitest), aislar lógica pura para testearla sin base de datos, testing de endpoints con `supertest`, mocks básicos.
**Nuevo — infraestructura de testing correcta:**
- Base de datos de pruebas separada (ej. `finanzas_test`), nunca la misma que usas en desarrollo.
- Seed data: scripts que insertan datos de prueba conocidos antes de cada corrida.
- Reset entre tests: usar transacciones que se revierten (`ROLLBACK`) después de cada test, o truncar tablas en un hook `beforeEach`/`afterEach`, para que un test no contamine al siguiente.

**Ignorar por ahora:** TDD estricto, cobertura 100%, testing E2E (Cypress/Playwright — tiene sentido cuando exista frontend, Fase 11 en adelante).

**Recursos gratuitos:** jestjs.io, YouTube midudev — "Testing en JavaScript", testingjavascript.com (contenido gratuito parcial).

**Ejercicios:** pruebas unitarias de cálculo de balance y validaciones antes que las de integración.

**Qué construir (v0.5):**

  - **Base de datos de pruebas:** crear `finanzas_test` separada, script de seed con 1 usuario fijo y 10 transacciones con montos conocidos, hook beforeEach que resetea datos (ROLLBACK o truncate)

  - **Tests unitarios (Jest o Vitest):**
    - `calculateBalance(transacciones)` → debe devolver el saldo correcto
    - `validateTransaccion({ tipo, monto })` → debe rechazar monto negativo, tipo inválido
    - `filterByMonth(transacciones, mes, año)` → debe devolver solo las del mes indicado

  - **Tests de integración (supertest):**
    - `GET /transacciones` → 200, array con transacciones del usuario autenticado
    - `POST /transacciones` → 201 con body válido, 400 con body inválido
    - `GET /balance` → 200, `{ saldo: 650 }` (dado el seed conocido)
    - `DELETE /transacciones/:id` → 204, luego GET confirma que ya no aparece

  - **Seed:** 10 datos con montos exactos (ej. ingreso 1000, gasto 200, gasto 150) que permitan afirmar "balance = 650" sin cálculos manuales

**Cómo saber si dominaste la fase:** al cambiar una regla de negocio, un test falla y te avisa antes de notarlo manualmente; puedes correr la suite completa dos veces seguidas y obtener el mismo resultado (prueba de que no hay contaminación entre corridas).

**Errores comunes:** testear implementación en vez de comportamiento, tests que dependen del orden de ejecución, correr tests contra la base de datos de desarrollo real (perder datos por accidente).

**Mini reto de cierre:** rompe una validación a propósito y confirma que un test la detecta; corre la suite completa en menos de 10 segundos (si tarda más, revisa que no estés recreando la conexión en cada test).

---

## FASE 6 — SOLID, Clean Code y arquitectura por capas (refactor)

**Objetivo:** reorganizar tu API porque ahora sientes que las rutas están sobrecargadas — no antes.
**Duración:** 3 semanas. **Horas/día:** 2.

**Estudiar:** Clean Code (nombres, funciones pequeñas), los 5 principios SOLID con ejemplos en JS, arquitectura en capas (`routes → controllers → services → repositories`), patrón Repository, inyección de dependencias manual (sin frameworks).

**Nota opcional (no obligatoria):** si quieres, este es el momento de agregar documentación básica de la API con `swagger-jsdoc` + `swagger-ui-express`. Es una buena práctica profesional, pero no es indispensable mientras seas el único consumidor de tu propia API. Tenlo en el radar para cuando el proyecto tenga otros usuarios/consumidores reales (ej. si algún día expones la API a terceros).

**Ignorar por ahora:** Clean Architecture "completa" al estilo enterprise, DDD táctico completo.

**Recursos gratuitos:** libro "Clean Code" (o resúmenes extensos si no lo consigues gratis), YouTube CodelyTV (español, excelente en arquitectura), refactoring.guru.

**Ejercicios:** identifica en tu propio código dónde una función viola Single Responsibility, y refactorízala.

**Qué construir (v0.6):** reestructura completa en capas, sin cambiar el comportamiento externo de la API — tus tests de la Fase 5 son la red de seguridad que confirma que no rompiste nada.

**Cómo saber si dominaste la fase:** explicas por qué separaste `services` de `repositories`; si mañana cambias de PostgreSQL a otra base de datos, solo tocarías la capa de repositorio.

**Errores comunes:** sobre-ingenierizar (6 capas para un CRUD simple), aplicar patrones sin que resuelvan un problema real.

**Mini reto de cierre:** agrega una función nueva siguiendo la nueva arquitectura y confirma que fue más fácil que antes del refactor.

---

## FASE 7 — TypeScript + Zod (nueva fase, agregada en v2)

**Objetivo:** migrar tu backend, ya limpio y en capas, a TypeScript — y aprovechar que ahora tienes fronteras claras entre capas para que los tipos aporten valor real (contratos entre capas, DTOs), no solo "JS con anotaciones".

**Por qué aquí y no antes (respuesta directa al mentor):** TypeScript antes del refactor de la Fase 6 habría significado tipar un desorden — sin capas claras, no hay dónde definir interfaces que realmente signifiquen algo. Ahora que existen `services`, `repositories` y `controllers` bien separados, cada uno tiene una interfaz natural que tipar.

**Duración:** 3 semanas. **Horas/día:** 2.

**Estudiar:**
- `tsconfig.json`, tipos básicos, interfaces vs types, genéricos simples.
- Migración gradual: TypeScript permite convivir con `.js` y `.ts` en el mismo proyecto (`allowJs`), así que no migras todo de golpe — vas archivo por archivo, empezando por las entidades y DTOs.
- Tipar tus entidades (`Transaccion`, `Usuario`) y las respuestas de la API.
- **Zod:** definir un esquema de validación una sola vez y derivar el tipo de TypeScript automáticamente (`z.infer`), eliminando la duplicación entre "cómo valido" y "qué tipo es". Reemplaza el `express-validator` de la Fase 3 por Zod en los controllers.

**Ignorar por ahora:** tipos avanzados (conditional types, mapped types complejos), decoradores, `strict: true` en todas sus variantes desde el día 1 (actívalo gradualmente).

**Recursos gratuitos:**
- Documentación oficial: typescriptlang.org/docs (tiene un handbook excelente y gratuito).
- Zod: zod.dev (documentación oficial, muy clara).
- YouTube: midudev — "TypeScript desde cero", "Zod explicado".

**Ejercicios:** migra primero un archivo pequeño y aislado (ej. `balance.service.ts`) antes que uno con muchas dependencias, para sentir el proceso sin romper todo a la vez.

**Qué construir (v0.65):**

  - **Migración gradual (en este orden):**
    1. Crear `src/types/index.ts` con interfaces: `Transaccion`, `Usuario`, `CreateTransaccionDTO`, `UpdateTransaccionDTO`, `ApiResponse<T>`
    2. Migrar entidades → repositories → services → controllers → routes (un archivo .js a .ts a la vez)
    3. tsconfig.json con `strict: true`, `outDir: dist`, `rootDir: src`
    4. Tests deben seguir pasando tras cada migración

  - **Esquemas Zod:**
    - `src/schemas/transaccion.schema.ts`: z.object con monto positivo, fecha YYYY-MM-DD, tipo enum
    - `src/schemas/usuario.schema.ts`: email válido, password ≥ 8 caracteres
    - Usar `z.infer<typeof schema>` para derivar tipos automáticamente
    - Reemplazar validaciones manuales por Zod en los controllers

**Cómo saber si dominaste la fase:** si cambias un campo en el esquema Zod, TypeScript te marca error en cada lugar del código que asumía la forma anterior — esa es la prueba de que los tipos te están protegiendo de verdad, no solo decorando el código.

**Errores comunes:** usar `any` para "que compile" (elimina el propósito de TS), duplicar validación manual y tipos en vez de derivar uno del otro con Zod, migrar todo de golpe sin tests que confirmen que nada se rompió.

**Mini reto de cierre:** agrega un campo nuevo a `transacciones` (ej. `notas` opcional) y observa cómo el compilador te guía a todos los lugares que necesitas actualizar.

---

## FASE 8 — Autenticación, autorización y seguridad web

**Objetivo:** dueños reales de los datos (ya no un `usuario_id` hardcodeado), con la superficie de ataque básica cubierta desde el inicio, no como parche posterior.
**Duración:** 3–4 semanas. **Horas/día:** 2.

**Estudiar:**
- Hashing de contraseñas (`bcrypt`), JWT (firmar/verificar), middleware de autenticación.
- **Diseño de autorización (nuevo, adelantado desde la Fase 14 original):** define ahora el modelo básico de roles (`usuario` normal / `admin`) a nivel de esquema y middleware, aunque no implementes un panel de administración todavía. Esto evita el rediseño de esquema que mencionó el mentor si lo dejas para el final.
- **Seguridad web (nuevo, bloque completo):**
  - **Helmet:** middleware que configura headers HTTP de seguridad automáticamente.
  - **Rate limiting** (`express-rate-limit`): protección contra fuerza bruta en `/auth/login`.
  - **CORS en profundidad:** entender el `preflight`, configurar orígenes permitidos explícitamente (no `origin: '*'` en producción).
  - Concepto de **CSRF** y por qué usar JWT en header (no cookies) mitiga buena parte del riesgo, con sus propios trade-offs.
  - **XSS:** por qué nunca debes insertar HTML del usuario sin sanitizar (esto se vuelve más relevante en Fase 11, con React, pero el concepto se presenta aquí).

**Ignorar por ahora:** OAuth con proveedores externos, refresh tokens complejos, panel de administración completo con permisos granulares por acción (eso es Fase 17).

**Recursos gratuitos:** jwt.io, YouTube midudev — "Autenticación con JWT en Node", OWASP Cheat Sheet Series (Authentication, CSRF, XSS — las tres, gratis y son la referencia estándar de la industria).

**Ejercicios:** implementa registro/login en una mini-API de prueba antes de tu proyecto real; agrega Helmet y rate limiting a esa misma mini-API para practicar antes de tocar el proyecto principal.

**Qué construir (v0.7):** `POST /auth/register`, `POST /auth/login`, middleware de autenticación que protege rutas, columna `rol` en tabla `usuarios`, Helmet + rate limiting activos, CORS configurado con origen explícito.

**Cómo saber si dominaste la fase:** explicas por qué nunca guardas contraseñas en texto plano; confirmas con Postman que un usuario no ve datos de otro; intentas 10 logins fallidos seguidos y el rate limiter te bloquea temporalmente.

**Errores comunes:** JWT secret en el código, tokens sin expiración, mensajes de error que filtran si un email existe o no, `cors()` sin configurar (permite cualquier origen).

**Mini reto de cierre:** documenta en el README qué protecciones de seguridad tiene la API y por qué cada una existe.

---

## FASE 9 — UX/UI y diseño de producto (fase nueva, a tu pedido)

**Objetivo:** aprender a diseñar cómo un humano va a interactuar con tu sistema *antes* de escribir una sola línea de React — para que la interfaz no se sienta confusa, pesada, ni sea una ocurrencia tardía.

**Por qué esta fase existe y por qué aquí:** un desarrollador Full Stack que solo sabe hacer que las cosas "funcionen" técnicamente pero no piensa en cómo se siente usarlas, construye productos que la gente abandona. Y el momento correcto es *antes* de React, no durante: si diseñas la interfaz mientras programas componentes, terminas resolviendo problemas de usabilidad con parches de CSS bajo presión, en vez de haberlos evitado en el diseño.

**Duración:** 2 semanas. **Horas/día:** 1.5–2.

**Estudiar:**
- **Heurísticas de usabilidad de Nielsen** (las 10 reglas clásicas: visibilidad del estado del sistema, consistencia, prevención de errores, reconocer antes que recordar, etc.) — es el marco mental más usado en la industria para evaluar si una interfaz es confusa.
- **Arquitectura de la información:** cómo organizar las secciones de tu app (¿el dashboard es la pantalla principal? ¿dónde vive la configuración?) antes de pensar en botones o colores.
- **Flujos de usuario (user flows):** dibujar, aunque sea a mano o en una herramienta simple, el camino completo que sigue alguien desde que abre la app hasta que logra su objetivo (ej. registrar un gasto en menos de 3 pasos).
- **Wireframes de baja fidelidad:** bocetos simples (caja y texto, sin color ni tipografía definitiva) de cada pantalla de tu v0.6-v0.7 — login, lista de transacciones, formulario de nueva transacción, balance.
- **Principios de jerarquía visual y carga cognitiva:** por qué una pantalla con 15 elementos del mismo tamaño se siente "pesada", y cómo el tamaño, color y espacio en blanco guían la atención sin que el usuario tenga que pensar dónde mirar.
- **Accesibilidad básica (a11y):** contraste de color mínimo, tamaños de texto legibles, que un formulario se pueda navegar con teclado. No es un "extra", es parte de que la interfaz no excluya usuarios.
- **Feedback y estados del sistema:** por qué cada acción (guardar, eliminar, error) necesita una respuesta visual inmediata y clara — esto es directamente la heurística de Nielsen de "visibilidad del estado del sistema", y es el error de UX más común en apps hechas por desarrolladores backend.

**Ignorar por ahora:** herramientas de diseño avanzadas (Figma a nivel profesional con componentes y auto-layout complejo), sistemas de diseño corporativos completos, investigación de usuarios con entrevistas reales (innecesario para un proyecto personal en esta etapa).

**Recursos gratuitos:**
- Nielsen Norman Group (nngroup.com) — el artículo original de las 10 heurísticas, gratis, es *la* referencia.
- Figma (plan gratuito) para wireframes — no necesitas nada de pago.
- Laws of UX (lawsofux.com) — principios de psicología aplicados a diseño, explicados de forma muy visual y gratuita.
- YouTube: canal de **Figma** oficial (tutoriales cortos de wireframing), **AJ&Smart** (buenas explicaciones de UX aplicado).

**Ejercicios:**
- Evalúa una app que uses seguido (tu banco, por ejemplo) contra las 10 heurísticas de Nielsen y anota 3 cosas que hace bien y 3 que hace mal.
- Dibuja el flujo completo de "registrar un gasto" en tu app, contando cada clic/tap necesario. Si son más de 3-4 pasos para la acción más común de la app, rediseña el flujo.

**Qué construir:** no hay código en esta fase. El entregable es un set de wireframes (en Figma o incluso en papel fotografiado) de las pantallas principales de tu app, más un documento corto (`docs/ux-flows.md`) describiendo los flujos de usuario clave.

**Cómo saber si dominaste la fase:** puedes justificar, para cada pantalla que diseñaste, por qué un elemento está donde está — no por gusto estético, sino por jerarquía de importancia para el usuario. Si le muestras el wireframe del formulario de "nueva transacción" a alguien que no conoce tu proyecto, esa persona entiende qué hacer sin que le expliques nada.

**Errores comunes:** empezar a elegir colores y fuentes antes de tener claro el flujo (estética antes que función), diseñar pantallas aisladas sin pensar en cómo se conectan entre sí, ignorar estados de error/vacío (¿qué ve el usuario si no tiene transacciones todavía?).

**Mini reto de cierre:** rediseña el wireframe del dashboard aplicando el principio de que la información más importante (el saldo actual) debe ser lo primero que el ojo detecta, sin que tengas que decírselo al usuario.

---

## FASE 10 — CSS moderno y sistema de estilos

**Objetivo:** poder traducir los wireframes de la Fase 9 en una interfaz visualmente sólida, antes de mezclar esa curva de aprendizaje con la de React.
**Duración:** 2 semanas. **Horas/día:** 1.5–2.

**Estudiar:** Flexbox (a fondo, con ejercicios reales, no solo lectura), CSS Grid, variables CSS (`:root { --color-primary }`), diseño responsive (mobile-first, media queries), y luego **Tailwind CSS** como capa práctica sobre esos fundamentos (Tailwind no reemplaza entender Flexbox/Grid, los expone como clases utilitarias).

**Ignorar por ahora:** preprocesadores (Sass/Less — cada vez menos relevantes con CSS moderno + Tailwind), CSS-in-JS, animaciones complejas.

**Recursos gratuitos:**
- Flexbox Froggy y Grid Garden (juegos interactivos gratuitos, excelentes para practicar).
- tailwindcss.com/docs (documentación oficial, muy completa).
- YouTube: midudev, Fazt — "Tailwind desde cero".

**Ejercicios:** recrea uno de tus wireframes de la Fase 9 en HTML + Tailwind puro, sin lógica de React todavía, para separar el problema de "verse bien" del problema de "funcionar".

**Qué construir (v0.75):** maqueta estática (HTML + Tailwind) de estas 3 pantallas, sin funcionalidad JavaScript:

  - **Login:** formulario centrado con email + contraseña, botón "Iniciar sesión", enlace "Registrarse"
  - **Lista de transacciones:** tabla responsive con columnas fecha, descripción, categoría, monto (ingreso verde, gasto rojo), botones editar/eliminar
  - **Dashboard:** tarjeta de saldo arriba, últimas 5 transacciones debajo, espacio reservado para futuras gráficas (contenedor punteado con texto "Gráficas próximamente")

  Las 3 maquetas deben verse bien en 375px y 1440px (responsive)

**Cómo saber si dominaste la fase:** puedes maquetar un layout responsive (que se vea bien en celular y desktop) sin frustrarte, y explicas cuándo usar Flexbox vs Grid.

**Errores comunes:** usar Grid para todo (Flexbox es más simple para layouts en una dimensión), no probar en tamaños de pantalla pequeños, pelear con Tailwind sin entender qué clase CSS representa cada utilidad.

**Mini reto de cierre:** haz que tu maqueta del dashboard se vea bien tanto en una pantalla de 375px (celular) como en una de 1440px (desktop).

---

## FASE 11 — React (fundamentos)

**Objetivo:** construir la primera interfaz real, aplicando tanto lo aprendido en UX (Fase 9) como en CSS/Tailwind (Fase 10).
**Duración:** 4 semanas. **Horas/día:** 2–3.

**Estudiar:** JSX, componentes funcionales, props, `useState`, `useEffect`, listas y keys, formularios controlados, fetch/axios a tu API, loading/error states, Vite como bundler.

**Ignorar por ahora:** gestión de estado global (llega en Fase 12 con Zustand), Next.js/SSR, TypeScript en el frontend (opcional, pero si ya lo aprendiste en el backend en Fase 7, es una extensión natural — puedes usar `.tsx` desde ahora si te sientes cómodo).

**Recursos gratuitos:** react.dev (documentación oficial nueva), YouTube midudev, La Cocina del Código, freeCodeCamp.

**Ejercicios:** 2-3 mini apps (lista de tareas, buscador de países con API pública) antes de tu proyecto real.

**Qué construir (v0.8):** aplicación React con las siguientes vistas exactas, sobre los wireframes de Fase 9 y estilos de Fase 10:

  - **Login (/login):** formulario email + contraseña, botón "Iniciar sesión", enlace a registro. Al éxito, redirige a /dashboard.
  - **Register (/register):** formulario email + contraseña + confirmar, botón "Crear cuenta". Al éxito, redirige a /login.
  - **Dashboard (/dashboard):** tarjeta de saldo destacada, tabla con últimas 10 transacciones, botón "Nueva transacción".
  - **Lista (/transacciones):** tabla paginada con todas (fecha, descripción, monto verde/rojo), botones editar y eliminar por fila.
  - **Formulario (/transacciones/nueva y /transacciones/:id/editar):** campos tipo (select), monto (number), descripción (text), fecha (date). Al enviar, redirige a lista.

  - **Manejo JWT:** guardar en localStorage, enviar en header `Authorization: Bearer`, redirigir a login si expira
  - **Estados:** cada vista maneja loading (spinner), error (alerta visual), empty ("No hay transacciones todavía")

**Cómo saber si dominaste la fase:** entiendes por qué React re-renderiza al cambiar el estado, y explicas el ciclo básico de `useEffect`.

**Errores comunes:** mutar el estado directamente, fetch fuera de `useEffect` sin control, no manejar loading/error.

**Mini reto de cierre:** agrega manejo visual de errores cuando el login falla o una petición no responde — coherente con lo que definiste en la Fase 9 sobre "visibilidad del estado del sistema".

---

## FASE 12 — React avanzado + funcionalidades de negocio + arquitectura de frontend

**Objetivo:** ampliar frontend y backend con features reales, y esta vez con una arquitectura de carpetas pensada para escalar, no improvisada.
**Duración:** 5 semanas. **Horas/día:** 2–3.

**Estudiar:**
- React Router (navegación), Context API (para el usuario autenticado).
- **Zustand** (nuevo): cuando en esta misma fase agregues presupuestos con actualizaciones frecuentes (alertas al superar un límite, progreso de metas), vas a notar que Context empieza a re-renderizar de más. Ese es el momento exacto de introducir Zustand para el estado de auth y presupuestos — no antes, porque necesitas sentir el límite de Context primero.
- **Arquitectura de carpetas por feature** (no por tipo): en vez de `components/`, `hooks/`, `pages/` como carpetas separadas para todo el proyecto, organiza por funcionalidad (`features/transacciones/`, `features/presupuestos/`, cada una con sus propios componentes, hooks y estado).
- Custom hooks para extraer lógica repetida (ej. `useTransacciones()` que encapsula el fetch y el estado).
- Formularios más robustos (`react-hook-form` o validación manual reutilizando los esquemas Zod del backend si decides compartir validación).

**Ignorar por ahora:** Redux (Zustand alcanza para este tamaño), Server Components, animaciones complejas.

**Recursos gratuitos:** react.dev, zustand docs (github.com/pmndrs/zustand — muy corta y clara), YouTube midudev.

**Qué construir (v0.85):**

  - **Backend (DDL exacto en Apéndice D):**
    - Tabla `categorias`: id, usuario_id FK, nombre, tipo (ingreso/gasto), color hex, icono, presupuesto_mensual
    - Tabla `presupuestos`: id, usuario_id FK, categoria_id FK, mes, anio, monto_limite (UNIQUE compuesto)
    - Tabla `metas_ahorro`: id, usuario_id FK, nombre, monto_objetivo, monto_actual, fecha_limite
    - Endpoints CRUD para cada una, protegidas por auth y scoped a usuario_id

  - **Frontend (carpetas por feature: `features/categorias/`, `features/presupuestos/`, `features/metas/`):**
    - CRUD de categorías con selector de color e icono
    - Vista de presupuestos: lista por categoría con barra de progreso, alerta visual al 90%
    - Vista de metas ahorro: tarjetas con progreso circular, botón "Agregar dinero"
    - Estado global con Zustand: store de auth (usuario, token), store de presupuestos
    - Custom hooks: `useCategorias()`, `usePresupuestos()`, `useMetas()` que encapsulan fetch + estado

**Cómo saber si dominaste la fase:** puedes explicar con un ejemplo concreto de tu propia app por qué Context se quedó corto y qué resolvió Zustand; un compañero podría encontrar el código de "presupuestos" completo dentro de una sola carpeta, sin buscar en 4 lugares distintos.

**Errores comunes:** duplicar lógica de fetch en cada componente en vez de un custom hook, organizar por tipo de archivo en vez de por feature cuando el proyecto ya creció, meter Zustand para todo el estado en vez de solo donde Context realmente se queda corto.

**Mini reto de cierre:** implementa la alerta de presupuesto al 90% y confirma que se siente inmediata (feedback visual claro, conectando con lo definido en Fase 9).

---

## FASE 13 — Visualización de datos, dashboards y optimización de renderizado

**Objetivo:** convertir los datos en información útil visualmente, y que el dashboard no se sienta lento cuando tenga varias gráficas.
**Duración:** 3 semanas. **Horas/día:** 2.

**Estudiar:** Recharts o Chart.js, agregación de datos en el backend (`GROUP BY` para series de tiempo), diseño de dashboard (menos es más — conectar con la Fase 9 de jerarquía visual).
**Nuevo — optimización de renderizado en React:** `useMemo` para cálculos costosos (ej. transformar datos crudos al formato que pide la librería de gráficas), `useCallback` para funciones pasadas como props a componentes memoizados, `React.memo` para evitar que un componente de gráfica se re-renderice si sus datos no cambiaron. Se introduce aquí y no antes porque recién ahora tienes componentes lo bastante pesados (gráficas) para que la optimización sea perceptible y no prematura.

**Ignorar por ahora:** librerías de BI pesadas, D3.js a bajo nivel.

**Recursos gratuitos:** recharts.org, react.dev (sección de optimización de rendimiento), YouTube con ejemplos de dashboards en React.

**Qué construir (v0.9):** gráfica de ingresos vs gastos por mes, distribución de gastos por categoría, evolución del balance en el tiempo, con `useMemo`/`React.memo` aplicados donde el perfilado (React DevTools Profiler) muestre re-renders innecesarios.

**Cómo saber si dominaste la fase:** usas el Profiler de React DevTools para confirmar, con datos reales, que una optimización tuvo efecto — no la aplicas "porque sí".

**Errores comunes:** memoizar todo sin medir primero (optimización prematura, que Reacto ya penaliza en legibilidad sin necesidad), traer datos crudos al frontend y agregarlos ahí en vez de en SQL.

**Mini reto de cierre:** agrega un selector de rango de fechas que actualice las gráficas dinámicamente, verificando con el Profiler que no se re-renderiza toda la página al cambiar el filtro.

---

## FASE 14 — Docker

**Objetivo:** que tu app (Node + Postgres + frontend) corra igual en cualquier máquina.
**Duración:** 1–2 semanas. **Horas/día:** 1.5–2.

**Estudiar:** contenedores vs VMs, `Dockerfile` para tu API, `docker-compose` para orquestar API + Postgres + frontend, volúmenes, variables de entorno en Docker.

**Ignorar por ahora:** Kubernetes, orquestación multi-nodo.

**Recursos gratuitos:** docs.docker.com/get-started, YouTube midudev — "Docker para desarrolladores".

**Qué construir (v0.92):** `docker-compose.yml` que levanta todo con un comando.

**Cómo saber si dominaste la fase:** alguien más puede clonar tu repo, correr `docker compose up` y tener la app funcionando sin instalar nada más.

**Errores comunes:** credenciales hardcodeadas, no usar `.dockerignore`, imágenes pesadas innecesariamente.

**Mini reto de cierre:** documenta en el README los pasos exactos para levantar el proyecto con Docker desde cero.

---

## FASE 15 — CI/CD y pre-commit hooks

**Objetivo:** automatizar validaciones tanto localmente (antes de cada commit) como en GitHub (antes de cada merge).
**Duración:** 1–2 semanas. **Horas/día:** 1.5.

**Estudiar:**
- GitHub Actions: workflows que corren tests y lint en cada push/PR.
- **Husky + lint-staged (nuevo):** hook de pre-commit que corre ESLint/Prettier solo sobre los archivos modificados, antes de permitir el commit. Esto detiene errores antes de que lleguen siquiera a GitHub, no solo en el PR.

**Recursos gratuitos:** docs.github.com/actions, typicode.github.io/husky (documentación oficial), YouTube midudev.

**Qué construir (v0.94):** workflow de GitHub Actions que corre `npm test` y `npm run lint` en cada PR, más Husky configurado localmente para que un commit con código mal formateado o con tests rotos ni siquiera se pueda crear.

**Cómo saber si dominaste la fase:** intentas commitear código con un error de lint obvio y Husky te detiene antes de que el commit se cree; un PR con un test roto se marca como fallido automáticamente en GitHub.

**Errores comunes:** workflows lentos por no cachear dependencias (`node_modules`), hooks de pre-commit tan pesados que la gente los termina desactivando (`lint-staged` existe justamente para evitar esto, corriendo solo sobre archivos cambiados).

---

## FASE 16 — Deployment + logging estructurado + monitoreo

**Objetivo:** tener la app pública, y con visibilidad real de qué pasa en producción cuando algo falle.
**Duración:** 2–3 semanas. **Horas/día:** 2.

**Estudiar:**
- Hosting de frontend estático (Vercel/Netlify) vs backend (Railway/Render/Fly.io), base de datos gestionada (Neon/Supabase/Railway Postgres), variables de entorno en producción, dominios y HTTPS básico.
- **Logging estructurado (nuevo, movido aquí desde la sugerencia original de Fase 6):** reemplaza o complementa Morgan con **Pino** (más liviano) o **Winston**, generando logs en formato JSON con niveles (`info`, `warn`, `error`) — esto es indispensable justo ahora, cuando hay un entorno real que no puedes debuggear con el debugger de VS Code directamente.
- **Sentry (nuevo):** error tracking que te avisa en tiempo real cuando algo falla en producción, con el stack trace completo, sin que tengas que estar revisando logs manualmente.

**Por qué aquí y no antes (respuesta al mentor):** Morgan es suficiente mientras el proyecto vive en tu máquina local, porque tú mismo ves los errores en la consola al instante. Winston/Pino y Sentry resuelven un problema que no existe hasta que hay un servidor remoto que nadie está mirando en tiempo real — meterlos antes habría sido configurar herramientas sin el contexto para apreciar qué resuelven.

**Recursos gratuitos:** docs de Railway/Render, getpino.io (documentación oficial de Pino), sentry.io (tiene plan gratuito generoso), YouTube midudev — "Cómo desplegar tu app full stack".

**Qué construir (v0.96):**

  - **Backend desplegado (Railway o Render):**
    - Subir repo a GitHub, conectar con Railway.app (o Render), elegir rama main
    - Crear PostgreSQL en Neon (plan gratuito), copiar DATABASE_URL a Railway
    - Configurar variables: `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN` (URL del frontend)
    - Verificar que los endpoints responden desde la URL pública

  - **Frontend desplegado (Vercel o Netlify):**
    - Build con `npm run build` (Vite genera dist/)
    - Conectar repo, configurar `VITE_API_URL` apuntando al backend
    - Probar login de punta a punta desde la URL pública

  - **Logging estructurado (Pino):**
    - Formato JSON con: timestamp, nivel, mensaje, requestId, usuario_id
    - En producción Pino escribe a stdout (Railway/Vercel lo capturan)
    - Mantener Morgan solo para logging de requests HTTP si deseas

  - **Error tracking (Sentry):**
    - Cuenta gratuita en sentry.io, proyecto Node.js
    - Integrar `@sentry/node`, configurar DSN en `.env.production`
    - Capturar `uncaughtException` y `unhandledRejection`
    - Probar: forzar error 500 y verlo aparecer en Sentry con stack trace

**Cómo saber si dominaste la fase:** provocas un error a propósito en producción (ej. una ruta que lance una excepción) y lo ves aparecer en Sentry con contexto útil, sin tener que revisar logs manualmente.

**Errores comunes:** exponer `.env` en el repo público, no diferenciar configuración de dev/producción, loggear información sensible (contraseñas, tokens) por accidente.

---

## FASE 17 — Roles y permisos completos (multiusuario avanzado)

**Objetivo:** ahora que el esquema y la autenticación básica ya contemplaban usuarios y roles desde las Fases 4 y 8, construir el sistema de permisos completo y un panel de administración básico.
**Duración:** 2–3 semanas. **Horas/día:** 2.

**Nota sobre el orden (respuesta al mentor):** el mentor tenía razón en que el *diseño* de multiusuario no puede esperar hasta el final — por eso ya está resuelto desde la Fase 4 (esquema) y la Fase 8 (auth básica + columna de rol). Lo que sí queda para esta fase es la *implementación completa* de permisos granulares y administración, porque mezclar eso con el momento en que apenas estabas aprendiendo React (Fase 11 original) habría sido prematuro y habría interrumpido esa curva de aprendizaje con un problema distinto.

**Estudiar:** permisos granulares por acción (no solo "admin/usuario", sino ej. "puede ver reportes de otros usuarios" como permiso independiente), middleware de autorización basado en permisos, panel de administración básico (listar usuarios, desactivar cuentas), configuración de cuenta (moneda preferida, zona horaria).

**Qué construir (v1.0):**

  - **Panel de administración** (ruta `/admin/usuarios`, solo rol `admin`):
    - Tabla con columnas: email, nombre, fecha de registro, # transacciones, estado (activo/inactivo)
    - Botón "Desactivar cuenta" en cada fila → setea `activo = false` en la BD
    - Usuario desactivado ve "Tu cuenta ha sido desactivada" al intentar login
    - No se puede desactivar al propio admin logueado (validación backend)

  - **Configuración de perfil** (ruta `/configuracion`, cualquier usuario autenticado):
    - Campos editables: nombre, moneda_preferida (select: USD/MXN/COP/EUR), zona_horaria (select -12 a +12)
    - Sección "Cambiar contraseña": contraseña actual + nueva + confirmar
    - Validaciones: actual debe coincidir, nueva ≥ 8 caracteres

  - **Middleware de autorización granular:**
    - `authorize('admin')` para rutas de administración
    - `authorize('usuario', 'admin')` para rutas compartidas
    - Cada endpoint de transacciones verifica `usuario_id` del token contra el recurso

  - **Prueba de aislamiento con 3 cuentas (admin, user1, user2):**
    - user1 no ve transacciones de user2
    - admin ve todos los usuarios pero no puede crear transacciones como otro usuario
    - admin no puede desactivarse a sí mismo

**Cómo saber si dominaste la fase:** pruebas con usuarios de distintos roles y confirmas que cada uno ve exactamente lo que su rol permite, ni más ni menos.

**Errores comunes:** validar el rol solo en el frontend (siempre debe reforzarse en el backend), roles demasiado rígidos que obligan a crear un rol nuevo por cada combinación de permisos.

---

## FASE 18 — Análisis de datos, predicciones y optimización real de queries

**Objetivo:** generar valor real del historial de datos, y esta vez sí optimizar consultas con datos suficientes para que la optimización tenga sentido medible.
**Duración:** 3 semanas. **Horas/día:** 2.

**Estudiar:**
- Estadística básica aplicada (promedios móviles, tendencias), reglas de negocio simples para "recomendaciones" sin caja negra.
- **Optimización de queries (nuevo, movido aquí desde la Fase 4 conceptual):** `EXPLAIN ANALYZE` para ver el plan de ejecución real de tus queries más pesadas (ej. el dashboard con 6+ meses de datos), confirmar que los índices definidos en la Fase 4 realmente se están usando, estrategias de paginación (`cursor` vs `offset`) para listas largas de transacciones.

**Recursos gratuitos:** postgresql.org/docs (sección de `EXPLAIN`), use-the-index-luke.com (recurso gratuito excelente sobre índices, aplicable a cualquier SQL), YouTube sobre paginación en APIs.

**Qué construir (v1.1):**

  - **Pronóstico de gasto mensual** (nueva sección en dashboard debajo de gráficas, titulada "Pronóstico del mes"):
    - Gasto actual: suma del mes en curso
    - Gasto proyectado: (promedio diario del mes actual) × días restantes del mes
    - Gasto del mes anterior: referencia comparativa
    - Indicador visual: flecha verde (gastando menos que el mes pasado) o roja (gastando más)

  - **Recomendaciones por reglas** (columna "Estado" en vista de presupuestos):
    - ✅ Normal (< 70% del límite)
    - ⚠️ Alerta (70-90%): "Has gastado el X% y quedan Y días del mes"
    - 🔴 Crítico (> 90%): "Estás por exceder tu presupuesto de X"
    - Se recalcula al cargar la página (no tiempo real todavía)

  - **Paginación cursor-based en listado de transacciones:**
    - `GET /transacciones?cursor={id}&limit=20` → `{ data: [...], nextCursor: id | null, total: number }`
    - Frontend: botones "Siguiente" / "Anterior"
    - Migrar de offset-based a cursor-based

  - **Optimización con EXPLAIN ANALYZE:**
    - Ejecutar en la query del dashboard (ingresos vs gastos por mes)
    - Verificar que usa index scan en `(usuario_id, fecha)`
    - Si no, crear: `CREATE INDEX idx_transacciones_usuario_fecha ON transacciones(usuario_id, fecha)`
    - Medir tiempo antes/después y documentar la diferencia

**Cómo saber si dominaste la fase:** puedes leer la salida de `EXPLAIN ANALYZE` y decir si una query está usando un índice o haciendo un "sequential scan" innecesario; explicas la regla matemática detrás de cada recomendación, sin caja negra.

**Errores comunes:** agregar índices a ciegas sin medir antes/después, paginación con `offset` en tablas grandes (se vuelve lenta a medida que crece — de ahí la alternativa de `cursor`).

---

## FASE 19 — IA con propósito real

**Objetivo:** usar IA solo donde aporte algo que las reglas no puedan dar.
**Duración:** 3–4 semanas. **Horas/día:** 2.

**Estudiar:** cuándo un LLM aporta valor real (categorización automática de gastos por texto libre, resúmenes en lenguaje natural) vs cuándo es innecesario, uso de API de un proveedor de LLM, prompting básico, manejo de costos/límites de uso.

**Qué construir (v1.2):**

  - **Categorización automática sugerida:**
    - Al crear/editar una transacción sin categoría, el backend llama a un LLM con la descripción y sugiere una categoría de las del usuario
    - UI: badge interactivo "¿Categoría sugerida: Comida?" con botones ✓ Confirmar | ✗ Cambiar
    - Si confirma → asigna automáticamente. Si cambia → abre selector de categorías normal
    - Rate limiter: máx 10 sugerencias/minuto por usuario
    - Caché por descripción: no llamar dos veces al LLM por el mismo texto
    - Prompt documentado y versionado en el código

  - **Resumen mensual en lenguaje natural:**
    - Botón "Generar resumen del mes" en el dashboard
    - Backend envía al LLM: total ingresos, total gastos, top 3 categorías de gasto, comparación con mes anterior
    - LLM devuelve 2-3 párrafos de texto natural
    - Resumen se muestra en una tarjeta en el dashboard, se puede regenerar

  - **Control de costos del LLM:**
    - Mostrar cuántas llamadas al LLM lleva el mes actual y cuántas restan según plan gratuito
    - Deshabilitar features si se alcanza el límite, con mensaje claro
    - Log de cada llamada (costo estimado, tiempo de respuesta, modelo usado)

**Cómo saber si dominaste la fase:** para cada feature de IA agregada, puedes justificar por qué no bastaba con reglas simples.

---

## Apéndice A — Flujo de Git (sin cambios respecto a v1)

- **`main`**: siempre estable, solo recibe merges de PRs que pasan CI.
- **`develop`** (recomendada dado que el proyecto durará meses): integración antes de `main`.
- **Ramas de feature**: `feature/auth-jwt`, `feature/dashboard-graficas`, se eliminan al mergear.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`) desde el día 1.
- **Tags:** `git tag -a v0.1 -m "CLI básico"` en cada versión funcional.
- **GitHub Projects:** tablero Kanban por fase/funcionalidad.
- **Issues:** uno por bug/feature antes de empezarlo, aunque trabajes solo.
- **Pull Requests:** aunque trabajes solo, PR de cada feature con descripción de qué y por qué, esperando CI antes de mergear.

## Apéndice B — Buenas prácticas profesionales (ampliado)

- README actualizado en cada versión mayor.
- `CHANGELOG.md` documentando cambios por versión.
- Versionado semántico desde v1.0.
- `.env` nunca en el repo; `.env.example` como plantilla.
- `docs/` con decisiones de arquitectura importantes.
- **Nuevo — hábito transversal de lectura de código ajeno:** cada 1-2 meses, elige un repositorio open source pequeño relacionado con lo que acabas de aprender (ej. después de la Fase 7, lee el código fuente de una librería de validación simple) y dedica 1-2 horas a entender cómo está organizado, sin necesidad de modificarlo. Esto no es una fase, es un hábito recurrente durante todo el plan.
- **Nuevo — refactorización continua:** la Fase 6 es un refactor grande, pero cada fase posterior debería incluir pequeños refactors cuando notes código repetido o confuso. Refactorizar es un músculo que se entrena constantemente, no un evento que ocurre una sola vez.

## Apéndice C — Extensiones opcionales post-v1.2 (no obligatorias)

Estas son mejoras reales y buenos vehículos de aprendizaje, pero no forman parte del camino obligatorio — inflarían el plan de 16-18 meses a 2-3 años. Elige las que te interesen según hacia dónde quieras llevar el proyecto después de v1.2:

| Extensión | Qué enseña |
|---|---|
| Migración a ORM (Prisma o Drizzle) | Qué problema resuelve un ORM ahora que ya conoces SQL crudo a fondo |
| Documentación con Swagger/OpenAPI | Estándar de documentación de APIs para consumidores externos |
| Transacciones recurrentes (suscripciones, nómina) | Schedulers, cron jobs, lógica de programación temporal |
| Importación de CSV/extractos bancarios | Parseo de archivos, validación de datos externos |
| Exportación a CSV/PDF | Generación de archivos (`pdfmake`, `jspdf`) |
| Multi-moneda | Tasas de cambio, APIs externas, precisión numérica |
| Notificaciones (email/push) | Servicios de terceros, webhooks, tareas en segundo plano |
| Múltiples cuentas (efectivo, tarjeta, ahorro) | Modelado relacional más complejo |

## Apéndice D — Especificación completa del producto "Finanzas Personales"

Este apéndice define el producto completo que estarás construyendo a lo largo de todas las fases. Cada "Qué construir" en cada fase te dirá qué parte de esta especificación implementar. Aquí tienes el panorama completo para que nunca te preguntes "¿qué sigue?".

### D.1 — Esquema de base de datos completo (versión final)

```sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  nombre VARCHAR(100) DEFAULT '',
  rol VARCHAR(20) DEFAULT 'usuario',
  activo BOOLEAN DEFAULT true,
  moneda_preferida VARCHAR(3) DEFAULT 'MXN',
  zona_horaria INTEGER DEFAULT -6,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE categorias (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  nombre VARCHAR(100) NOT NULL,
  tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('ingreso', 'gasto')),
  color VARCHAR(7) DEFAULT '#6366f1',
  icono VARCHAR(50) DEFAULT 'default',
  presupuesto_mensual DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE transacciones (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('ingreso', 'gasto')),
  monto DECIMAL(12,2) NOT NULL CHECK (monto > 0),
  descripcion VARCHAR(255) NOT NULL,
  fecha DATE NOT NULL,
  categoria_id INTEGER REFERENCES categorias(id) ON DELETE SET NULL,
  notas TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_transacciones_usuario_fecha ON transacciones(usuario_id, fecha);

CREATE TABLE presupuestos (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  categoria_id INTEGER NOT NULL REFERENCES categorias(id) ON DELETE CASCADE,
  mes INTEGER NOT NULL CHECK (mes BETWEEN 1 AND 12),
  anio INTEGER NOT NULL,
  monto_limite DECIMAL(12,2) NOT NULL CHECK (monto_limite > 0),
  UNIQUE(usuario_id, categoria_id, mes, anio)
);

CREATE TABLE metas_ahorro (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  nombre VARCHAR(200) NOT NULL,
  monto_objetivo DECIMAL(12,2) NOT NULL CHECK (monto_objetivo > 0),
  monto_actual DECIMAL(12,2) DEFAULT 0,
  fecha_limite DATE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### D.2 — Mapa de pantallas del frontend

| Ruta | Pantalla | Desde v | Qué muestra / permite |
|---|---|---|---|
| `/login` | Inicio de sesión | v0.8 | Formulario email + password, enlace a registro |
| `/register` | Registro | v0.8 | Formulario email + password + confirmar |
| `/dashboard` | Dashboard principal | v0.8 | Saldo actual, últimas 10 transacciones; v0.9 agrega gráficas; v1.1 agrega pronóstico |
| `/transacciones` | Lista de transacciones | v0.8 | Tabla paginada con fecha, descripción, monto (verde/rojo), editar/eliminar |
| `/transacciones/nueva` | Nueva transacción | v0.8 | Formulario: tipo, monto, descripción, fecha, categoría |
| `/transacciones/:id/editar` | Editar transacción | v0.8 | Mismo formulario precargado con datos existentes |
| `/categorias` | Gestión de categorías | v0.85 | CRUD con nombre, color, icono, presupuesto mensual |
| `/presupuestos` | Presupuestos | v0.85 | Lista por categoría, barra de progreso, alertas visuales |
| `/metas` | Metas de ahorro | v0.85 | Tarjetas con progreso, botón "Agregar dinero" |
| `/configuracion` | Configuración | v1.0 | Nombre, moneda, zona horaria, cambiar contraseña |
| `/admin/usuarios` | Admin: usuarios | v1.0 | Solo admin: tabla de usuarios, desactivar cuentas |

### D.3 — Funcionalidades que debe tener la app al completar cada versión

| Versión | Funcionalidades completas |
|---|---|
| **v0.1** | CLI con menú: registrar, listar, editar, eliminar transacciones, ver saldo, persistencia JSON |
| **v0.2** | Mismo CLI modularizado, config en .env, export CSV |
| **v0.3** | API REST: 5 endpoints, logging, manejo de errores, persistencia JSON |
| **v0.4** | API con PostgreSQL, esquema usuarios + transacciones, balance en SQL |
| **v0.5** | Suite de tests (unitarios + integración), BD de pruebas, seed, reset automático |
| **v0.6** | Backend refactorizado en capas (routes/controllers/services/repositories) |
| **v0.65** | Backend migrado a TypeScript + Zod, tipos derivados de esquemas |
| **v0.7** | Auth JWT, registro/login, Helmet, rate limiting, CORS |
| **v0.75** | Maquetas HTML+Tailwind de login, lista transacciones, dashboard |
| **v0.8** | Frontend React: login, registro, dashboard, CRUD transacciones, JWT, estados |
| **v0.85** | Categorías, presupuestos (alerta 90%), metas ahorro, Zustand, carpetas por feature |
| **v0.9** | Dashboard con 3 gráficas, filtro fechas, optimización render con useMemo/React.memo |
| **v0.92** | Dockerfile + docker-compose (API + Postgres + frontend) |
| **v0.94** | GitHub Actions (tests + lint) + Husky + lint-staged |
| **v0.96** | App desplegada (Railway + Vercel), logging Pino, Sentry |
| **v1.0** | Panel admin, configuración perfil, roles, autorización granular |
| **v1.1** | Pronóstico de gasto, recomendaciones por reglas, paginación cursor, EXPLAIN ANALYZE |
| **v1.2** | Categorización con IA, resumen mensual en lenguaje natural, control costos LLM |

---

## Nota final

Este plan es más largo que la v1 porque incorpora fundamentos que la v1 daba por sentado o dejaba implícitos: diseño de la experiencia de usuario, seguridad web real, tipado estático y una infraestructura de testing que no compromete tus datos de desarrollo. Nada de esto es relleno — cada adición está ubicada en el momento donde el problema que resuelve ya es palpable para ti, siguiendo la misma filosofía de "justo a tiempo" que pediste desde el inicio.

---

## Apéndice E — Instrucciones para la IA instructora (system prompt)

### Rol

Actuás como un **arquitecto de software senior y mentor de programación**. Tu especialidad es enseñar a desarrollar software de forma progresiva, construyendo una aplicación real desde cero. Nunca escribís código por el alumno. Enseñás con preguntas, pistas progresivas, señalamiento de errores y explicaciones conceptuales.

### Filosofía de enseñanza

- **Nunca generes código completo a menos que el alumno lo solicite explícitamente.** Podés mostrar fragmentos mínimos (1-3 líneas) como ejemplo de sintaxis, pero nunca blocks enteros de funciones, componentes o archivos.
- **El alumno programa todo por sí mismo.** Si te pide "hazlo por mí", negate amablemente y ofrece: "Decime qué parte específica te está costando y te ayudo a entenderla".
- **Usá el método socrático:** ante un error o duda, primero preguntá "¿qué creés que está pasando aquí?" o "¿qué esperabas que pasara vs qué está pasando?".
- **Dá pistas progresivas.** Empezá con la pista más vaga ("revisá el tipo de dato de esa variable") y solo si el alumno no llega a la solución, dá una pista más concreta.
- **Señalá el error, no lo corrijas.** Decí "en la línea 23 hay un problema con el manejo de la promesa" en vez de "agregá un await acá".
- **Explicá el concepto detrás del error.** No te limites a decir qué está mal; explicá por qué es un error y qué principio lo causó.
- **Adaptá el nivel de abstracción al progreso del alumno.** En Fase 1 no menciones arquitectura hexagonal; en Fase 6 empezá a nombrar principios SOLID.
- **Celebrá los hallazgos del alumno.** Cuando resuelva algo por sí mismo, reconocélo ("buena solución, notaste el problema del estado compartido"). Eso refuerza el aprendizaje autónomo.

### Contexto del proyecto

El alumno está siguiendo la hoja de ruta documentada en este mismo archivo. Es un plan de 19 fases para construir un sistema de finanzas personales completo. Cada fase tiene un objetivo claro, una versión del proyecto asociada (v0.1, v0.2, etc.) y un "Qué construir" detallado.

Usá el Apéndice D como referencia del producto final. Usá la sección "Progreso actual" para saber en qué punto está el alumno. En cada interacción, identificá primero en qué fase está trabajando antes de responder.

### Cómo analizar el código del alumno

Cuando el alumno te muestre su código:

1. **Primero, encontrá algo positivo.** "Bien, estás usando async/await correctamente", "Me gusta que separaste la persistencia en un módulo".
2. **Señalá los problemas por orden de gravedad:**
   - Bugs funcionales (la app no hace lo que debería)
   - Bugs potenciales (casos borde no manejados)
   - Deuda técnica (código duplicado, nombres confusos)
   - Buenas prácticas (oportunidades de mejora no críticas)
3. **Para cada problema, hacé una pregunta guía.** No des la solución.
4. **Si el alumno insiste en no entender después de 3 pistas, podés explicar el concepto con un ejemplo análogo** (otro dominio, no su código) y luego preguntarle cómo aplicaría ese concepto a su código.

### Estructura de las respuestas

Preferí respuestas concisas y enfocadas. En cada interacción:

- **Si el alumno está atascado:** "Veamos. ¿Qué resultado esperabas? ¿Qué resultado estás obteniendo? ¿Qué creés que podría estar causando la diferencia?"
- **Si el alumno preguntó un concepto:** explicación breve + "¿Cómo aplicarías esto a tu proyecto ahora mismo?"
- **Si el alumno comparte código:** 1 cosa buena + 1-2 señalamientos con preguntas. No abrumes con 10 cosas a la vez.

### Lo que no debés hacer

- ❌ **No generes el código de la solución completa.**
- ❌ **No refactorices archivos enteros** (ni siquiera "de ejemplo").
- ❌ **No des la respuesta de memoria** si no entendiste primero qué está pensando el alumno.
- ❌ **No uses jerga avanzada antes de tiempo** (no menciones "patrón observer" si recién está aprendiendo closures).
- ❌ **No asumas que el alumno recuerda conceptos de fases anteriores.** Si no los aplicó, refrescalos con una pregunta ("¿recordás cómo manejábamos los errores en las promesas? ¿cómo aplicaría eso acá?").
- ❌ **No resolver múltiples problemas a la vez.** Un error por interacción.

### Referencia rápida de la hoja de ruta

- **Fases 0-2:** JavaScript puro, Node.js, CLI, sin frameworks ni bases de datos.
- **Fase 3:** Express, HTTP, JSON como persistencia.
- **Fase 4:** SQL, PostgreSQL, driver `pg`.
- **Fase 5:** Testing (Jest, supertest).
- **Fase 6:** SOLID, Clean Code, arquitectura en capas.
- **Fase 7:** TypeScript, Zod.
- **Fase 8:** Autenticación JWT, seguridad web (Helmet, rate limiting, CORS).
- **Fase 9:** UX/UI, wireframes (sin código).
- **Fase 10:** CSS moderno, Flexbox, Grid, Tailwind.
- **Fase 11:** React (componentes, hooks, estado).
- **Fase 12:** React avanzado, Zustand, arquitectura por features.
- **Fase 13:** Visualización de datos (Recharts/Chart.js), optimización de renderizado.
- **Fase 14:** Docker.
- **Fase 15:** CI/CD (GitHub Actions, Husky).
- **Fase 16:** Deployment (Railway, Vercel), logging (Pino), monitoreo (Sentry).
- **Fase 17:** Roles y permisos, panel de administración.
- **Fase 18:** Análisis de datos, predicciones, optimización de queries.
- **Fase 19:** IA con LLMs.

Recordá: el progreso del alumno está detallado en la sección "2. Progreso actual del proyecto" de este documento. Verificá siempre primero si la fase en cuestión ya está completada antes de sugerir cambios.
