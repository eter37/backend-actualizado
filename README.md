# Trabajo de programacion 

API REST para la gestión de un supermercado

## Integrantes y responsabilidades

Nombre: Santiago Rodriguez Ospina
Responsabilidad: todo el proyecto.



## Requisitos previos

Antes de ejecutar el proyecto asegúrese de tener instalado:

- Node.js v20 o superior
- PostgreSQL 
- pgAdmin 

---

## Instrucciones de ejecución

Siga estos pasos para poder ejecutar correctamente el proyecto.

### Paso 1 — Clonar el repositorio

```bash
git clone https://github.com/eter37/supermercado.git
cd supermercado
```

### Paso 2 — Instalar dependencias

```bash
npm install
```

### Paso 3 — Crear la base de datos

Abra pgAdmin y cree una base de datos llamada exactamente:

marketsoft

Este paso es obligatorio antes de continuar. Si la base de datos no existe el servidor no podrá conectarse.

### Paso 4 — Crear el archivo de variables de entorno

Cree un archivo llamado `.env` en la raíz del proyecto con el siguiente contenido:
DB_HOST=localhost
DB_PORT=5432
DB_NAME=marketsoft
DB_USER=postgres
DB_PASSWORD= SU PROPIA CONTRASEÑA
PORT=3000

SUPER IMPORTANTE --> Reemplace correctamente en el cambo de DB_PASSWORD con la contraseña que configuró al instalar PostgreSQL. !!! IMPORTANTE !!!

> ⚠️ Este archivo no viene incluido en el repositorio por seguridad. Debe crearlo manualmente.

### Paso 5 — Iniciar el servidor

```bash
npm start
```

Si todo está correcto verá en la terminal:
Base de datos conectada y tablas sincronizadas
Servidor corriendo en http://localhost:3000

Para poder probar los endpoints seguir estas instrucciones a continuacion: 

### Paso 6 — Acceder a la documentación Swagger

Abra su navegador y entre a:
http://localhost:3000/api-docs

Desde ahí puede probar todos los endpoints de la API de forma interactiva.

---
## Ejemplos de endpoints

> ⚠️ **El orden de creación es importante.** Los datos tienen dependencias entre sí.
> Debe seguir este orden obligatoriamente:
> 1. Primero crear un **Proveedor**
> 2. Luego crear un **Producto** (requiere el ID del proveedor)
> 3. Luego crear un **Usuario**
> 4. Finalmente crear una **Venta** (requiere el ID del usuario y del producto)

---

### 1. Crear un proveedor — `POST /api/providers`

Haga esto primero. El `id` que retorna se usará al crear productos.

```json
{
  "name": "Distribuidora Central",
  "phone": "3001234567",
  "email": "contacto@distribuidora.com",
  "city": "Manizales"
}
```



### 2. Crear un producto — `POST /api/products`

Use el `id` del proveedor creado en el paso anterior en el campo `providerId`.

```json
{
  "name": "Arroz Diana 500g",
  "description": "Arroz blanco de primera calidad",
  "price": 3500,
  "stock": 100,
  "providerId": 1
}
```

> ⚠️ El precio debe ser mayor a 0 y el stock no puede ser negativo. De lo contrario retornará error 400.

---

### 3. Crear un usuario — `POST /api/users`

```json
{
  "name": "Carlos Pérez",
  "email": "carlos@marketsoft.com",
  "role": "admin"
}
```


> ⚠️ El email debe ser único. Si ya existe retornará error 400.

---

### 4. Crear una venta — `POST /api/sales`

Use el `id` del usuario creado en `userId` y el `id` del producto en `productId`.
El campo `total` se calcula automáticamente multiplicando precio por cantidad.

```json
{
  "userId": 1,
  "details": [
    { "productId": 1, "quantity": 3 }
  ]
}
```

Respuesta esperada `201`:
```json
{
  "id": 1,
  "userId": 1,
  "total": 10500,
  "date": "2026-04-12T00:00:00.000Z"
}
```




