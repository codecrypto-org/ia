#!/bin/bash

# Crear el archivo docker-compose.yml
cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  db:
    container_name: postgres-container
    image: postgres:latest
    environment:
      POSTGRES_PASSWORD: my-secret-password
      POSTGRES_DB: northwind
    ports:
      - "5432:5432"
    volumes:
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
EOF

# Descargar el script de Northwind para PostgreSQL
curl -o init.sql https://raw.githubusercontent.com/pthom/northwind_psql/master/northwind.sql

# Iniciar el contenedor
docker-compose up -d

# Esperar a que PostgreSQL esté listo
echo "Esperando a que PostgreSQL se inicie..."
sleep 10

# Verificar la instalación
docker exec -it postgres-container psql -U postgres -d northwind -c "SELECT COUNT(*) FROM products;"

echo "Instalación completada. La base de datos Northwind está lista para usar." 