-- Subconsultas con IN y NOT IN

-- Ejercicio 1: Clientes sin pedidos con NOT IN
-- Las claves foráneas de pedido son obligatorias y no devuelven NULL.
SELECT c.*
FROM cliente AS c
WHERE c.id NOT IN (SELECT id_cliente FROM pedido)
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 2: Comerciales sin pedidos con NOT IN
SELECT s.*
FROM comercial AS s
WHERE s.id NOT IN (SELECT id_comercial FROM pedido)
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id;
