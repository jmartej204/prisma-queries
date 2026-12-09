-- Consultas sobre una tabla

-- Ejercicio 1: Pedidos, del más reciente al más antiguo
SELECT *
FROM pedido
ORDER BY fecha DESC NULLS LAST, id;

-- Ejercicio 2: Dos pedidos de mayor valor
SELECT *
FROM pedido
ORDER BY total DESC, id
LIMIT 2;

-- Ejercicio 3: Identificadores únicos de clientes con pedidos
SELECT DISTINCT id_cliente
FROM pedido
ORDER BY id_cliente;

-- Ejercicio 4: Pedidos de 2017 superiores a 500 €
SELECT *
FROM pedido
WHERE fecha >= DATE '2017-01-01' AND fecha < DATE '2018-01-01'
  AND total > 500
ORDER BY id;

-- Ejercicio 5: Comerciales con comisión entre 0.05 y 0.11
SELECT nombre, apellido1, apellido2
FROM comercial
WHERE comision BETWEEN 0.05 AND 0.11
ORDER BY id;

-- Ejercicio 6: Comisión máxima
SELECT MAX(comision) AS comision
FROM comercial;

-- Ejercicio 7: Clientes con segundo apellido
SELECT id, nombre, apellido1
FROM cliente
WHERE apellido2 IS NOT NULL
ORDER BY apellido1, apellido2, nombre, id;

-- Ejercicio 8: Nombres de clientes que empiezan por A y terminan en n, o empiezan por P
SELECT nombre
FROM cliente
WHERE nombre LIKE 'A%n' OR nombre LIKE 'P%'
ORDER BY nombre;

-- Ejercicio 9: Nombres de clientes que no empiezan por A
SELECT nombre
FROM cliente
WHERE nombre NOT LIKE 'A%'
ORDER BY nombre;

-- Ejercicio 10: Nombres únicos de comerciales que terminan en «el» o en «o»
SELECT DISTINCT nombre
FROM comercial
WHERE nombre LIKE '%el' OR nombre LIKE '%o'
ORDER BY nombre;
