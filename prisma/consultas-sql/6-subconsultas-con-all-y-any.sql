-- Subconsultas con ALL y ANY

-- Ejercicio 1: Pedido más caro, sin MAX, ORDER BY ni LIMIT
SELECT p.*
FROM pedido AS p
WHERE p.total >= ALL (SELECT total FROM pedido);

-- Ejercicio 2: Clientes sin pedidos con ALL
-- Las claves foráneas de pedido son obligatorias y no devuelven NULL.
SELECT c.*
FROM cliente AS c
WHERE c.id <> ALL (SELECT id_cliente FROM pedido)
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 3: Comerciales sin pedidos con ALL
SELECT s.*
FROM comercial AS s
WHERE s.id <> ALL (SELECT id_comercial FROM pedido)
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id;
