-- Consultas multitabla (Composición externa)

-- Ejercicio 1 (LEFT JOIN): Todos los clientes y sus pedidos
SELECT c.*, p.id AS pedido_id, p.total, p.fecha, p.id_cliente, p.id_comercial
FROM cliente AS c
LEFT JOIN pedido AS p ON c.id = p.id_cliente
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id, p.id;

-- Ejercicio 1 (RIGHT JOIN): Todos los clientes y sus pedidos
SELECT c.*, p.id AS pedido_id, p.total, p.fecha, p.id_cliente, p.id_comercial
FROM pedido AS p
RIGHT JOIN cliente AS c ON c.id = p.id_cliente
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id, p.id;

-- Ejercicio 2 (LEFT JOIN): Todos los comerciales y sus pedidos
SELECT s.*, p.id AS pedido_id, p.total, p.fecha, p.id_cliente, p.id_comercial
FROM comercial AS s
LEFT JOIN pedido AS p ON s.id = p.id_comercial
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id, p.id;

-- Ejercicio 2 (RIGHT JOIN): Todos los comerciales y sus pedidos
SELECT s.*, p.id AS pedido_id, p.total, p.fecha, p.id_cliente, p.id_comercial
FROM pedido AS p
RIGHT JOIN comercial AS s ON s.id = p.id_comercial
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id, p.id;

-- Ejercicio 3 (LEFT JOIN): Clientes sin pedidos
SELECT c.*
FROM cliente AS c
LEFT JOIN pedido AS p ON c.id = p.id_cliente
WHERE p.id IS NULL
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 3 (RIGHT JOIN): Clientes sin pedidos
SELECT c.*
FROM pedido AS p
RIGHT JOIN cliente AS c ON c.id = p.id_cliente
WHERE p.id IS NULL
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 4 (LEFT JOIN): Comerciales sin pedidos
SELECT s.*
FROM comercial AS s
LEFT JOIN pedido AS p ON s.id = p.id_comercial
WHERE p.id IS NULL
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id;

-- Ejercicio 4 (RIGHT JOIN): Comerciales sin pedidos
SELECT s.*
FROM pedido AS p
RIGHT JOIN comercial AS s ON s.id = p.id_comercial
WHERE p.id IS NULL
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id;

-- Ejercicio 5 (LEFT JOIN): Clientes y comerciales sin pedidos, distinguidos por tipo
-- La colación española coincide con el criterio de ordenación usado al combinar las listas en TypeScript.
SELECT 'cliente' AS tipo, c.id, c.nombre COLLATE "es-x-icu" AS nombre,
       c.apellido1 COLLATE "es-x-icu" AS apellido1, c.apellido2 COLLATE "es-x-icu" AS apellido2
FROM cliente AS c
LEFT JOIN pedido AS p ON c.id = p.id_cliente
WHERE p.id IS NULL
UNION ALL
SELECT 'comercial' AS tipo, s.id, s.nombre, s.apellido1, s.apellido2
FROM comercial AS s
LEFT JOIN pedido AS p ON s.id = p.id_comercial
WHERE p.id IS NULL
ORDER BY apellido1, apellido2, nombre, tipo, id;

-- Ejercicio 5 (RIGHT JOIN): Clientes y comerciales sin pedidos, distinguidos por tipo
SELECT 'cliente' AS tipo, c.id, c.nombre COLLATE "es-x-icu" AS nombre,
       c.apellido1 COLLATE "es-x-icu" AS apellido1, c.apellido2 COLLATE "es-x-icu" AS apellido2
FROM pedido AS p
RIGHT JOIN cliente AS c ON c.id = p.id_cliente
WHERE p.id IS NULL
UNION ALL
SELECT 'comercial' AS tipo, s.id, s.nombre, s.apellido1, s.apellido2
FROM pedido AS p
RIGHT JOIN comercial AS s ON s.id = p.id_comercial
WHERE p.id IS NULL
ORDER BY apellido1, apellido2, nombre, tipo, id;

-- Ejercicio 6: ¿Se puede usar NATURAL LEFT JOIN o NATURAL RIGHT JOIN?
SELECT 'No directamente. NATURAL JOIN une las columnas con el mismo nombre: compararía '
       'pedido.id con cliente.id o comercial.id, pero pedido.id identifica al propio pedido. '
       'La relación correcta usa pedido.id_cliente o pedido.id_comercial, indicada con ON.' AS respuesta;
