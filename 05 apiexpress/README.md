2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:

Crea un archivo `.env` en la raíz del proyecto:

```env:README.md
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=northwind
DB_HOST=localhost
DB_PORT=5432
PORT=3000
```

## Base de Datos

### Opción 1: Usando Docker

1. Inicia el contenedor de PostgreSQL:

```bash
docker run -d \
  --name northwind_db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=northwind \
  -e POSTGRES_USER=postgres \
  -p 5432:5432 \
  postgres:latest
```

### Opción 2: PostgreSQL Local

1. Asegúrate de tener PostgreSQL instalado y corriendo
2. Crea una base de datos llamada `northwind`
3. La tabla `users` se creará automáticamente al ejecutar los tests

## Ejecución

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

### Tests
```bash
npm test
```

## Endpoints

### Usuarios

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/users` | Obtener todos los usuarios |
| GET | `/api/users/:id` | Obtener un usuario por ID |
| POST | `/api/users` | Crear un nuevo usuario |
| PUT | `/api/users/:id` | Actualizar un usuario existente |
| DELETE | `/api/users/:id` | Eliminar un usuario |

### Ejemplos de Uso

#### Crear Usuario
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "secretpassword"
  }'
```

#### Obtener Usuarios
```bash
curl http://localhost:3000/api/users
```

#### Obtener Usuario por ID
```bash
curl http://localhost:3000/api/users/1
```

#### Actualizar Usuario
```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "email": "john.updated@example.com",
    "password": "newpassword"
  }'
```

#### Eliminar Usuario
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

## Estructura del Proyecto

```
users-crud/
├── src/
│   ├── config/
│   │   └── database.js
│   │   └── userController.js
│   │   └── userModel.js
│   │   └── userRoutes.js
│   │   └── user.test.js
│   │   └── app.js
│   │   └── server.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── README.md
```

## Estructura de la Base de Datos

### Tabla: users

| Columna | Tipo | Restricciones |
|---------|------|---------------|
| id | SERIAL | PRIMARY KEY |
| name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(100) | UNIQUE, NOT NULL |
| password | VARCHAR(100) | NOT NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

## Scripts Disponibles

- `npm start`: Inicia la aplicación en modo producción
- `npm run dev`: Inicia la aplicación en modo desarrollo con hot-reload
- `npm test`: Ejecuta los tests

## Tecnologías Utilizadas

- Express.js
- PostgreSQL
- Jest (Testing)
- Supertest (API Testing)
- Docker (opcional)

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

ISC