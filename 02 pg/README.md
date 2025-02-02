# Proyecto Northwind Database Docker

Este proyecto proporciona una configuración automatizada para desplegar la base de datos Northwind en un contenedor Docker y exportar datos de ejemplo.

## Requisitos Previos

- Docker
- Docker Compose
- Curl
- Bash

## Estructura del Proyecto 

## Volúmenes

Los datos de PostgreSQL se persisten en un volumen Docker llamado `postgres_data`.

## Puertos

El servicio de PostgreSQL está configurado para ejecutarse en el puerto 5432.

## Solución de Problemas

1. Si el puerto 5432 está en uso:
   - Modifica el puerto en `docker-compose.yml`
   - Ejemplo: cambiar "5432:5432" a "5433:5432"

2. Si hay problemas de permisos:
   - Asegúrate de que el script tiene permisos de ejecución
   - Verifica que tienes permisos para ejecutar comandos Docker

## Instrucciones de ejecución

1. Clona este repositorio:
```bash
git clone <url-del-repositorio>
```

2. Navega al directorio del proyecto:
```bash
cd <nombre-del-directorio>
```

3. Dale permisos de ejecución al script de configuración:
```bash
chmod +x setup.sh
```

4. Ejecuta el script de configuración:
```bash
./setup.sh
```



5. Para detener los contenedores:
```bash
docker-compose down
```


## Ejecutar consultas personalizadas

Para ejecutar consultas personalizadas en la base de datos Northwind:

1. Con el contenedor en ejecución, usa el siguiente comando:

```bash
docker exec -i northwind_db psql -U postgres -d northwind -c "select * from customers"
```


2. Para importar un archivo CSV a una tabla existente:

```bash
docker exec -i northwind_db psql -U postgres -d northwind -c "\COPY customers1 FROM './customers.csv' WITH CSV HEADER"
```





## Contribuir

Si deseas contribuir al proyecto:
1. Haz un Fork del repositorio
2. Crea una rama para tu característica
3. Envía un Pull Request

## Licencia

[Especifica la licencia de tu proyecto aquí]

## Contacto

[Tu información de contacto aquí] 