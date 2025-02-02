#!/bin/bash

# Descargar el archivo SQL de Northwind
echo "Descargando archivo SQL de Northwind..."
curl -o northwind.sql https://raw.githubusercontent.com/pthom/northwind_psql/master/northwind.sql

# Iniciar los contenedores con docker-compose
echo "Iniciando contenedores..."
docker-compose up -d

# Esperar a que PostgreSQL esté listo
echo "Esperando a que PostgreSQL esté listo..."
sleep 4

# Cargar los datos en la base de datos
echo "Cargando datos en la base de datos..."
docker exec -i northwind_db psql -U postgres -d northwind < northwind.sql

# Ejecutar la consulta y guardar en CSV
echo "Ejecutando consulta y guardando en CSV..."
docker exec -i northwind_db psql -U postgres -d northwind -c "\COPY (SELECT * FROM customers) TO STDOUT WITH CSV HEADER" > customers.csv

echo "¡Proceso completado!"
echo "Los datos de los clientes se han guardado en customers.csv"
