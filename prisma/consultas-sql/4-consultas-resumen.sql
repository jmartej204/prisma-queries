-- Consultas resumen

-- Ejercicio 1: Importe total de todos los pedidos
SELECT SUM(total) AS suma FROM pedido;

-- Ejercicio 2: Importe medio de los pedidos
SELECT AVG(total) AS media FROM pedido;

-- Ejercicio 3: Número de comerciales distintos en los pedidos
SELECT COUNT(DISTINCT id_comercial) AS total_comerciales FROM pedido;

-- Ejercicio 4: Número total de clientes
SELECT COUNT(*) AS total_clientes FROM cliente;

-- Ejercicio 5: Mayor importe de un pedido
SELECT MAX(total) AS maximo FROM pedido;

-- Ejercicio 6: Menor importe de un pedido
SELECT MIN(total) AS minimo FROM pedido;

-- Ejercicio 7: Categoría máxima por ciudad
SELECT ciudad, MAX(categoria) AS categoria_maxima
FROM cliente
GROUP BY ciudad
ORDER BY ciudad;

-- Ejercicio 8: Importe máximo por cliente y día
SELECT c.id, c.nombre, c.apellido1, c.apellido2, p.fecha, MAX(p.total) AS maximo
FROM cliente AS c
INNER JOIN pedido AS p ON c.id = p.id_cliente
WHERE p.fecha IS NOT NULL
GROUP BY c.id, p.fecha
ORDER BY c.id, p.fecha;

-- Ejercicio 9: Importe máximo por cliente y día, solo si supera 2000 €
SELECT c.id, c.nombre, c.apellido1, c.apellido2, p.fecha, MAX(p.total) AS maximo
FROM cliente AS c
INNER JOIN pedido AS p ON c.id = p.id_cliente
WHERE p.fecha IS NOT NULL
GROUP BY c.id, p.fecha
HAVING MAX(p.total) > 2000
ORDER BY c.id, p.fecha;

-- Ejercicio 10: Importe máximo por comercial el 2016-08-17
SELECT s.id, s.nombre, s.apellido1, s.apellido2, MAX(p.total) AS total
FROM comercial AS s
INNER JOIN pedido AS p ON s.id = p.id_comercial
WHERE p.fecha = DATE '2016-08-17'
GROUP BY s.id
ORDER BY s.id;

-- Ejercicio 11: Número de pedidos por cliente, incluidos los que tienen cero
SELECT c.id, c.nombre, c.apellido1, c.apellido2, COUNT(p.id) AS numero_pedidos
FROM cliente AS c
LEFT JOIN pedido AS p ON c.id = p.id_cliente
GROUP BY c.id
ORDER BY c.id;

-- Ejercicio 12: Número de pedidos por cliente en 2017
SELECT c.id, c.nombre, c.apellido1, c.apellido2, COUNT(p.id) AS numero_pedidos
FROM cliente AS c
LEFT JOIN pedido AS p ON c.id = p.id_cliente
  AND p.fecha >= DATE '2017-01-01' AND p.fecha < DATE '2018-01-01'
GROUP BY c.id
ORDER BY c.id;

-- Ejercicio 13: Importe máximo por cliente, o cero si no tiene pedidos
SELECT c.id, c.nombre, c.apellido1, COALESCE(MAX(p.total), 0) AS maximo
FROM cliente AS c
LEFT JOIN pedido AS p ON c.id = p.id_cliente
GROUP BY c.id
ORDER BY c.id;

-- Ejercicio 14: Pedido de mayor valor por año, incluidos los empates
WITH clasificados AS (
  SELECT p.*, EXTRACT(YEAR FROM p.fecha)::int AS anio,
         RANK() OVER (PARTITION BY EXTRACT(YEAR FROM p.fecha) ORDER BY p.total DESC) AS posicion
  FROM pedido AS p
  WHERE p.fecha IS NOT NULL
)
SELECT anio, id, total, fecha, id_cliente, id_comercial
FROM clasificados
WHERE posicion = 1
ORDER BY anio, id;

-- Ejercicio 15: Número total de pedidos por año
SELECT EXTRACT(YEAR FROM fecha)::int AS anio, COUNT(*) AS numero_pedidos
FROM pedido
WHERE fecha IS NOT NULL
GROUP BY anio
ORDER BY anio;
