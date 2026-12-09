-- Consultas multitabla (Composición interna)

-- Ejercicio 1 (SQL1): Clientes con pedidos, sin duplicados
SELECT DISTINCT c.id, c.nombre, c.apellido1, c.apellido2
FROM cliente AS c, pedido AS p
WHERE c.id = p.id_cliente
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 1 (SQL2): Clientes con pedidos, sin duplicados
SELECT DISTINCT c.id, c.nombre, c.apellido1, c.apellido2
FROM cliente AS c
INNER JOIN pedido AS p ON c.id = p.id_cliente
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 2 (SQL1): Datos de cada pedido y su cliente
SELECT p.*, c.id AS cliente_id, c.nombre, c.apellido1, c.apellido2, c.ciudad, c.categoria
FROM cliente AS c, pedido AS p
WHERE c.id = p.id_cliente
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id, p.id;

-- Ejercicio 2 (SQL2): Datos de cada pedido y su cliente
SELECT p.*, c.id AS cliente_id, c.nombre, c.apellido1, c.apellido2, c.ciudad, c.categoria
FROM cliente AS c
INNER JOIN pedido AS p ON c.id = p.id_cliente
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id, p.id;

-- Ejercicio 3 (SQL1): Datos de cada pedido y su comercial
SELECT p.*, s.id AS comercial_id, s.nombre, s.apellido1, s.apellido2, s.comision
FROM comercial AS s, pedido AS p
WHERE s.id = p.id_comercial
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id, p.id;

-- Ejercicio 3 (SQL2): Datos de cada pedido y su comercial
SELECT p.*, s.id AS comercial_id, s.nombre, s.apellido1, s.apellido2, s.comision
FROM comercial AS s
INNER JOIN pedido AS p ON s.id = p.id_comercial
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id, p.id;

-- Ejercicio 4 (SQL1): Clientes con sus pedidos y el comercial asociado
SELECT p.*, c.id AS cliente_id, c.nombre AS cliente_nombre,
       c.apellido1 AS cliente_apellido1, c.apellido2 AS cliente_apellido2,
       c.ciudad, c.categoria, s.id AS comercial_id, s.nombre AS comercial_nombre,
       s.apellido1 AS comercial_apellido1, s.apellido2 AS comercial_apellido2, s.comision
FROM cliente AS c, pedido AS p, comercial AS s
WHERE c.id = p.id_cliente AND s.id = p.id_comercial
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id, p.id;

-- Ejercicio 4 (SQL2): Clientes con sus pedidos y el comercial asociado
SELECT p.*, c.id AS cliente_id, c.nombre AS cliente_nombre,
       c.apellido1 AS cliente_apellido1, c.apellido2 AS cliente_apellido2,
       c.ciudad, c.categoria, s.id AS comercial_id, s.nombre AS comercial_nombre,
       s.apellido1 AS comercial_apellido1, s.apellido2 AS comercial_apellido2, s.comision
FROM cliente AS c
INNER JOIN pedido AS p ON c.id = p.id_cliente
INNER JOIN comercial AS s ON s.id = p.id_comercial
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id, p.id;

-- Ejercicio 5 (SQL1): Clientes con algún pedido de 2017 entre 300 y 1000 €
SELECT DISTINCT c.*
FROM cliente AS c, pedido AS p
WHERE c.id = p.id_cliente
  AND p.fecha >= DATE '2017-01-01' AND p.fecha < DATE '2018-01-01'
  AND p.total BETWEEN 300 AND 1000
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 5 (SQL2): Clientes con algún pedido de 2017 entre 300 y 1000 €
SELECT DISTINCT c.*
FROM cliente AS c
INNER JOIN pedido AS p ON c.id = p.id_cliente
WHERE p.fecha >= DATE '2017-01-01' AND p.fecha < DATE '2018-01-01'
  AND p.total BETWEEN 300 AND 1000
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 6 (SQL1): Comerciales de los pedidos de María Santana Moreno
SELECT s.nombre, s.apellido1, s.apellido2
FROM comercial AS s, pedido AS p, cliente AS c
WHERE s.id = p.id_comercial AND c.id = p.id_cliente
  AND c.nombre = 'María' AND c.apellido1 = 'Santana' AND c.apellido2 = 'Moreno'
GROUP BY s.id
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id;

-- Ejercicio 6 (SQL2): Comerciales de los pedidos de María Santana Moreno
SELECT s.nombre, s.apellido1, s.apellido2
FROM comercial AS s
INNER JOIN pedido AS p ON s.id = p.id_comercial
INNER JOIN cliente AS c ON c.id = p.id_cliente
WHERE c.nombre = 'María' AND c.apellido1 = 'Santana' AND c.apellido2 = 'Moreno'
GROUP BY s.id
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id;

-- Ejercicio 7 (SQL1): Nombres de los clientes del comercial Daniel Sáez Vega
SELECT c.nombre
FROM cliente AS c, pedido AS p, comercial AS s
WHERE c.id = p.id_cliente AND s.id = p.id_comercial
  AND s.nombre = 'Daniel' AND s.apellido1 = 'Sáez' AND s.apellido2 = 'Vega'
GROUP BY c.id
ORDER BY c.nombre, c.id;

-- Ejercicio 7 (SQL2): Nombres de los clientes del comercial Daniel Sáez Vega
SELECT c.nombre
FROM cliente AS c
INNER JOIN pedido AS p ON c.id = p.id_cliente
INNER JOIN comercial AS s ON s.id = p.id_comercial
WHERE s.nombre = 'Daniel' AND s.apellido1 = 'Sáez' AND s.apellido2 = 'Vega'
GROUP BY c.id
ORDER BY c.nombre, c.id;
