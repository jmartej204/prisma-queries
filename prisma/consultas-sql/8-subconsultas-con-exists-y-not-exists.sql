-- Subconsultas con EXISTS y NOT EXISTS

-- Ejercicio 1: Clientes sin pedidos con NOT EXISTS
SELECT c.*
FROM cliente AS c
WHERE NOT EXISTS (SELECT 1 FROM pedido AS p WHERE p.id_cliente = c.id)
ORDER BY c.apellido1, c.apellido2, c.nombre, c.id;

-- Ejercicio 2: Comerciales sin pedidos con NOT EXISTS
SELECT s.*
FROM comercial AS s
WHERE NOT EXISTS (SELECT 1 FROM pedido AS p WHERE p.id_comercial = s.id)
ORDER BY s.apellido1, s.apellido2, s.nombre, s.id;
