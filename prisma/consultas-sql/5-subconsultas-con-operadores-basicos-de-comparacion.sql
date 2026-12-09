-- Subconsultas con operadores básicos de comparación

-- Ejercicio 1: Pedidos de Adela Salas Díaz
-- La correlación por la clave primaria no necesita que el nombre completo sea único.
SELECT p.*
FROM pedido AS p
WHERE p.id_cliente = (
  SELECT c.id
  FROM cliente AS c
  WHERE c.id = p.id_cliente
    AND c.nombre = 'Adela' AND c.apellido1 = 'Salas' AND c.apellido2 = 'Díaz'
)
ORDER BY p.id;

-- Ejercicio 2: Número de pedidos de Daniel Sáez Vega
SELECT COUNT(*) AS numero_pedidos
FROM pedido AS p
WHERE p.id_comercial = (
  SELECT s.id
  FROM comercial AS s
  WHERE s.id = p.id_comercial
    AND s.nombre = 'Daniel' AND s.apellido1 = 'Sáez' AND s.apellido2 = 'Vega'
);

-- Ejercicio 3: Clientes que hicieron el pedido más caro de 2019
SELECT c.*
FROM cliente AS c
WHERE (
  SELECT MAX(p.total)
  FROM pedido AS p
  WHERE p.id_cliente = c.id
    AND p.fecha >= DATE '2019-01-01' AND p.fecha < DATE '2020-01-01'
) = (
  SELECT MAX(p.total)
  FROM pedido AS p
  WHERE p.fecha >= DATE '2019-01-01' AND p.fecha < DATE '2020-01-01'
)
ORDER BY c.id;

-- Ejercicio 4: Fecha e importe del pedido más barato de Pepe Ruiz Santana
WITH pedidos_pepe AS (
  SELECT p.fecha, p.total
  FROM pedido AS p
  WHERE p.id_cliente = (
    SELECT c.id
    FROM cliente AS c
    WHERE c.id = p.id_cliente
      AND c.nombre = 'Pepe' AND c.apellido1 = 'Ruiz' AND c.apellido2 = 'Santana'
  )
)
SELECT fecha, total
FROM pedidos_pepe
WHERE total = (SELECT MIN(total) FROM pedidos_pepe)
ORDER BY fecha;

-- Ejercicio 5: Clientes y pedidos de 2017 con importe igual o superior a la media de 2017
SELECT c.*, p.id AS pedido_id, p.total, p.fecha, p.id_cliente, p.id_comercial
FROM cliente AS c, pedido AS p
WHERE c.id = p.id_cliente
  AND p.fecha >= DATE '2017-01-01' AND p.fecha < DATE '2018-01-01'
  AND p.total >= (
    SELECT AVG(p2017.total)
    FROM pedido AS p2017
    WHERE p2017.fecha >= DATE '2017-01-01' AND p2017.fecha < DATE '2018-01-01'
  )
ORDER BY c.id, p.id;
