# Endpoints del Backend - PartyApp

## Base URL
```
http://localhost:3000/api
```

## Autenticación

### Registro de Usuario
```
POST /auth/register
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "password": "password123",
  "phone": "+56912345678"
}

Response:
{
  "success": true,
  "user": {
    "id": "user_123",
    "name": "Juan Pérez",
    "email": "juan@ejemplo.com",
    "phone": "+56912345678"
  },
  "token": "jwt_token_here"
}
```

### Inicio de Sesión
```
POST /auth/login
Content-Type: application/json

{
  "email": "juan@ejemplo.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "user": {
    "id": "user_123",
    "name": "Juan Pérez",
    "email": "juan@ejemplo.com"
  },
  "token": "jwt_token_here"
}
```

## Categorías

### Obtener Todas las Categorías
```
GET /categories
Authorization: Bearer <token>

Response:
{
  "success": true,
  "categories": [
    {
      "id": "all",
      "name": "Todos",
      "icon": "🎉",
      "description": "Todos los servicios"
    },
    {
      "id": "birthday",
      "name": "Cumpleaños",
      "icon": "🎂",
      "description": "Servicios para cumpleaños"
    }
  ]
}
```

### Obtener Categoría Específica
```
GET /categories/:id
Authorization: Bearer <token>

Response:
{
  "success": true,
  "category": {
    "id": "birthday",
    "name": "Cumpleaños",
    "icon": "🎂",
    "description": "Servicios para cumpleaños"
  }
}
```

## Proveedores

### Obtener Todos los Proveedores
```
GET /providers
Authorization: Bearer <token>

Query Parameters:
- category: string (opcional)
- search: string (opcional)
- page: number (opcional, default: 1)
- limit: number (opcional, default: 10)

Response:
{
  "success": true,
  "providers": [
    {
      "id": "provider_1",
      "name": "Fiesta Mágica",
      "image": "https://example.com/image.jpg",
      "rating": 4.8,
      "reviewCount": 234,
      "deliveryTime": "45-60 min",
      "location": "Providencia",
      "services": [...]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### Obtener Proveedor Específico
```
GET /providers/:id
Authorization: Bearer <token>

Response:
{
  "success": true,
  "provider": {
    "id": "provider_1",
    "name": "Fiesta Mágica",
    "image": "https://example.com/image.jpg",
    "rating": 4.8,
    "reviewCount": 234,
    "deliveryTime": "45-60 min",
    "location": "Providencia",
    "description": "Descripción del proveedor",
    "services": [
      {
        "id": "service_1",
        "name": "Decoración con Globos Premium",
        "description": "Arco de globos, centro de mesa y decoración completa",
        "price": 85000,
        "image": "https://example.com/service.jpg",
        "category": "decoration",
        "duration": "3 horas"
      }
    ]
  }
}
```

### Crear Proveedor (Admin)
```
POST /providers
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Nuevo Proveedor",
  "image": "https://example.com/image.jpg",
  "deliveryTime": "30-45 min",
  "location": "Las Condes",
  "description": "Descripción del proveedor"
}

Response:
{
  "success": true,
  "provider": {
    "id": "provider_new",
    "name": "Nuevo Proveedor",
    ...
  }
}
```

## Servicios

### Obtener Todos los Servicios
```
GET /services
Authorization: Bearer <token>

Query Parameters:
- category: string (opcional)
- provider: string (opcional)
- minPrice: number (opcional)
- maxPrice: number (opcional)

Response:
{
  "success": true,
  "services": [
    {
      "id": "service_1",
      "name": "Decoración con Globos Premium",
      "description": "Arco de globos, centro de mesa y decoración completa",
      "price": 85000,
      "image": "https://example.com/service.jpg",
      "category": "decoration",
      "duration": "3 horas",
      "provider": {
        "id": "provider_1",
        "name": "Fiesta Mágica"
      }
    }
  ]
}
```

### Obtener Servicio Específico
```
GET /services/:id
Authorization: Bearer <token>

Response:
{
  "success": true,
  "service": {
    "id": "service_1",
    "name": "Decoración con Globos Premium",
    "description": "Arco de globos, centro de mesa y decoración completa",
    "price": 85000,
    "image": "https://example.com/service.jpg",
    "category": "decoration",
    "duration": "3 horas",
    "provider": {
      "id": "provider_1",
      "name": "Fiesta Mágica"
    }
  }
}
```

## Carrito

### Agregar Item al Carrito
```
POST /cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "serviceId": "service_1",
  "providerId": "provider_1",
  "quantity": 1
}

Response:
{
  "success": true,
  "cartItem": {
    "id": "cart_item_1",
    "service": {...},
    "provider": {...},
    "quantity": 1,
    "total": 85000
  }
}
```

### Actualizar Cantidad
```
PUT /cart/update/:itemId
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 2
}

Response:
{
  "success": true,
  "cartItem": {
    "id": "cart_item_1",
    "quantity": 2,
    "total": 170000
  }
}
```

### Remover Item del Carrito
```
DELETE /cart/remove/:itemId
Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Item removido del carrito"
}
```

### Obtener Carrito
```
GET /cart
Authorization: Bearer <token>

Response:
{
  "success": true,
  "cart": {
    "items": [
      {
        "id": "cart_item_1",
        "service": {...},
        "provider": {...},
        "quantity": 1,
        "total": 85000
      }
    ],
    "total": 85000,
    "itemCount": 1
  }
}
```

### Limpiar Carrito
```
DELETE /cart/clear
Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Carrito limpiado"
}
```

## Órdenes

### Crear Orden
```
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "serviceId": "service_1",
      "providerId": "provider_1",
      "quantity": 1
    }
  ],
  "userInfo": {
    "name": "Juan Pérez",
    "address": "Av. Providencia 123",
    "phone": "+56912345678",
    "email": "juan@ejemplo.com"
  },
  "paymentMethod": "credit"
}

Response:
{
  "success": true,
  "order": {
    "id": "order_123",
    "items": [...],
    "total": 85000,
    "user": {...},
    "paymentMethod": "credit",
    "status": "pending",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Obtener Orden Específica
```
GET /orders/:id
Authorization: Bearer <token>

Response:
{
  "success": true,
  "order": {
    "id": "order_123",
    "items": [...],
    "total": 85000,
    "user": {...},
    "paymentMethod": "credit",
    "status": "confirmed",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

### Obtener Órdenes del Usuario
```
GET /orders
Authorization: Bearer <token>

Query Parameters:
- status: string (opcional)
- page: number (opcional)
- limit: number (opcional)

Response:
{
  "success": true,
  "orders": [
    {
      "id": "order_123",
      "total": 85000,
      "status": "confirmed",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

### Actualizar Estado de Orden
```
PUT /orders/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "confirmed"
}

Response:
{
  "success": true,
  "order": {
    "id": "order_123",
    "status": "confirmed",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

## Usuarios

### Obtener Perfil
```
GET /users/profile
Authorization: Bearer <token>

Response:
{
  "success": true,
  "user": {
    "id": "user_123",
    "name": "Juan Pérez",
    "email": "juan@ejemplo.com",
    "phone": "+56912345678",
    "address": "Av. Providencia 123"
  }
}
```

### Actualizar Perfil
```
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Juan Carlos Pérez",
  "phone": "+56987654321",
  "address": "Nueva dirección 456"
}

Response:
{
  "success": true,
  "user": {
    "id": "user_123",
    "name": "Juan Carlos Pérez",
    "email": "juan@ejemplo.com",
    "phone": "+56987654321",
    "address": "Nueva dirección 456"
  }
}
```

## Reseñas

### Crear Reseña
```
POST /providers/:id/reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excelente servicio, muy profesional"
}

Response:
{
  "success": true,
  "review": {
    "id": "review_1",
    "rating": 5,
    "comment": "Excelente servicio, muy profesional",
    "user": {
      "id": "user_123",
      "name": "Juan Pérez"
    },
    "createdAt": "2024-01-15T12:00:00Z"
  }
}
```

### Obtener Reseñas de Proveedor
```
GET /providers/:id/reviews
Authorization: Bearer <token>

Query Parameters:
- page: number (opcional)
- limit: number (opcional)

Response:
{
  "success": true,
  "reviews": [
    {
      "id": "review_1",
      "rating": 5,
      "comment": "Excelente servicio",
      "user": {
        "id": "user_123",
        "name": "Juan Pérez"
      },
      "createdAt": "2024-01-15T12:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

## Códigos de Estado HTTP

- `200` - OK - Operación exitosa
- `201` - Created - Recurso creado exitosamente
- `400` - Bad Request - Datos inválidos
- `401` - Unauthorized - Token inválido o expirado
- `403` - Forbidden - Sin permisos para la operación
- `404` - Not Found - Recurso no encontrado
- `500` - Internal Server Error - Error del servidor

## Autenticación

Todos los endpoints (excepto registro e inicio de sesión) requieren autenticación mediante JWT token en el header:

```
Authorization: Bearer <jwt_token>
```

## Paginación

Los endpoints que devuelven listas soportan paginación con los siguientes parámetros:

- `page`: Número de página (default: 1)
- `limit`: Elementos por página (default: 10, max: 100)

La respuesta incluye información de paginación:

```json
{
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

## Filtros y Búsqueda

Varios endpoints soportan filtros y búsqueda:

- `search`: Búsqueda por texto
- `category`: Filtrar por categoría
- `minPrice`/`maxPrice`: Rango de precios
- `status`: Estado de órdenes
- `provider`: Filtrar por proveedor

## Notas de Implementación

1. **Validación**: Todos los endpoints deben validar los datos de entrada
2. **Sanitización**: Sanitizar datos para prevenir inyecciones
3. **Rate Limiting**: Implementar límites de velocidad para prevenir abuso
4. **Logging**: Registrar todas las operaciones importantes
5. **Error Handling**: Manejar errores de forma consistente
6. **CORS**: Configurar CORS para permitir requests desde el frontend
7. **Security**: Implementar medidas de seguridad (helmet, etc.)
8. **Testing**: Crear tests unitarios y de integración para todos los endpoints
