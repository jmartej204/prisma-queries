-- CreateTable
CREATE TABLE "cliente" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "apellido1" VARCHAR(100) NOT NULL,
    "apellido2" VARCHAR(100),
    "ciudad" VARCHAR(100),
    "categoria" INTEGER,

    CONSTRAINT "cliente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comercial" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "apellido1" VARCHAR(100) NOT NULL,
    "apellido2" VARCHAR(100),
    "comision" DOUBLE PRECISION,

    CONSTRAINT "comercial_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pedido" (
    "id" SERIAL NOT NULL,
    "total" DOUBLE PRECISION NOT NULL,
    "fecha" DATE,
    "id_cliente" INTEGER NOT NULL,
    "id_comercial" INTEGER NOT NULL,

    CONSTRAINT "pedido_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_id_cliente_fkey" FOREIGN KEY ("id_cliente") REFERENCES "cliente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_id_comercial_fkey" FOREIGN KEY ("id_comercial") REFERENCES "comercial"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
