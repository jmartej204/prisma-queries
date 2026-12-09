# prisma-queries

Proyecto de ejemplo con **Prisma ORM + PostgreSQL (Docker Compose)**, equivalente al esquema MySQL `ventas`.

## Estructura

```
├── docker-compose.yml      # Postgres 16 (usuario/pass: prisma/prisma, BD: ventas, puerto host 5433)
├── .env                    # DATABASE_URL
├── package.json
└── prisma/
    ├── schema.prisma        # Modelos: Cliente, Comercial, Pedido
    ├── seed.js              # Carga los mismos datos del script MySQL original
    ├── consultas/           # Ejercicios resueltos con Prisma ORM y TypeScript
    └── consultas-sql/       # Los mismos ejercicios en SQL plano, ejecutado con Prisma
```

## Mapeo de tipos MySQL → Prisma/Postgres

| MySQL                          | Prisma                        | Postgres (generado)     |
|--------------------------------|--------------------------------|-------------------------|
| `INT UNSIGNED AUTO_INCREMENT`  | `Int @id @default(autoincrement())` | `serial`           |
| `VARCHAR(100)`                 | `String @db.VarChar(100)`      | `varchar(100)`          |
| `FLOAT` / `DOUBLE`             | `Float`                        | `double precision`       |
| `DATE`                         | `DateTime? @db.Date`          | `date`                  |
| `FOREIGN KEY`                  | relaciones `@relation`          | FK reales               |

Los nombres de tablas (`cliente`, `comercial`, `pedido`) y de columnas FK (`id_cliente`, `id_comercial`) se conservan con `@@map` / `@map`.

## Uso

Instala las dependencias con `npm ci`.

1. Levantar PostgreSQL:
   ```bash
   npm run db:up        # docker compose up -d
   ```
2. Crear las tablas (genera migración + cliente):
   ```bash
   npm run migrate       # prisma migrate dev --name init
   ```
3. Cargar los datos de ejemplo:
   ```bash
   npm run seed
   ```
4. Explorar los datos (opcional):
   ```bash
   npm run studio        # Prisma Studio en http://localhost:5555
   ```

Otros comandos:
- `npm run db:down` — parar el contenedor (los datos persisten en el volumen `pgdata`)
- `npm run db:reset` — borrado total (volumen incluido) y reinicio

## Ejercicios: Prisma ORM y SQL plano

Una vez creadas las tablas y cargados los datos, puedes ejecutar cada sección por separado
en cualquiera de las dos versiones. Ambas son de solo lectura, usan Prisma Client
y muestran los resultados por número de ejercicio.

| Sección | Prisma ORM | SQL plano |
|---|---|---|
| 1. Consultas sobre una tabla | `npm run consultas:1` | `npm run consultas:sql:1` |
| 2. Consultas multitabla (Composición interna) | `npm run consultas:2` | `npm run consultas:sql:2` |
| 3. Consultas multitabla (Composición externa) | `npm run consultas:3` | `npm run consultas:sql:3` |
| 4. Consultas resumen | `npm run consultas:4` | `npm run consultas:sql:4` |
| 5. Subconsultas con operadores básicos de comparación | `npm run consultas:5` | `npm run consultas:sql:5` |
| 6. Subconsultas con `ALL` y `ANY` | `npm run consultas:6` | `npm run consultas:sql:6` |
| 7. Subconsultas con `IN` y `NOT IN` | `npm run consultas:7` | `npm run consultas:sql:7` |
| 8. Subconsultas con `EXISTS` y `NOT EXISTS` | `npm run consultas:8` | `npm run consultas:sql:8` |

Para ejecutar juntas las secciones 5 a 8, usa `npm run consultas:subconsultas`
o `npm run consultas:sql:subconsultas`.

- **[`prisma/consultas/`](prisma/consultas/):** cada script TypeScript (`.ts`) crea su
  propio `PrismaClient`, ejecuta los ejercicios en orden y cierra el cliente en `finally`.
  Los filtros, la selección, las relaciones y el orden se escriben directamente en
  cada llamada. El resultado se guarda en una constante con tipo explícito antes de mostrarlo.
  No usa SQL crudo. Los comentarios `// Ejercicio …` coinciden con los del archivo SQL
  de la misma sección.
- **[`prisma/consultas-sql/`](prisma/consultas-sql/):** contiene un archivo `.sql` por
  sección. `ejecutar.ts` crea su propio cliente Prisma, lee las sentencias del
  repositorio, las ejecuta en orden con `$queryRaw` y cierra el cliente en `finally`.
  Aquí se conservan las variantes SQL1 (`FROM` con comas y `WHERE`) y SQL2 (`INNER JOIN`),
  las variantes `LEFT JOIN` y `RIGHT JOIN` y los operadores de cada sección de subconsultas.

La sección 2 solo muestra clientes con pedidos; la sección 3 incluye también a quienes
no tienen pedidos. El recuento de 2017 muestra todos los clientes, incluso con cero pedidos.
`npm run typecheck` comprueba los tipos de ambas implementaciones.

### Ejemplos de la API de Prisma

```js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Pedidos con su cliente y comercial (equivalente a un JOIN)
const pedidos = await prisma.pedido.findMany({
  include: { cliente: true, comercial: true },
});

// Total vendido por ciudad
const porCiudad = await prisma.cliente.findMany({
  include: { pedidos: { select: { total: true } } },
});
```
