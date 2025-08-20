# Configuración de Environments y Backend

## 📋 Descripción

Este documento explica cómo configurar los environments de Angular para conectar con el backend de PartyApp.

## 🏗️ Estructura de Environments

### Archivos de Environment

- **`environment.ts`** - Configuración para desarrollo (localhost)
- **`environment.prod.ts`** - Configuración para producción
- **`environment.staging.ts`** - Configuración para staging

### Configuraciones Principales

```typescript
export const environment = {
  production: false, // true en producción
  apiUrl: 'http://localhost:3000/api', // URL del backend
  
  backend: {
    baseUrl: 'http://localhost:3000',
    apiVersion: 'v1',
    timeout: 30000, // 30 segundos
    retryAttempts: 3
  },
  
  auth: {
    tokenKey: 'authToken',
    userKey: 'userData',
    refreshTokenKey: 'refreshToken',
    tokenExpiryKey: 'tokenExpiry'
  }
  // ... más configuraciones
};
```

## 🔧 Configuración del Backend

### URLs por Ambiente

| Ambiente | URL del Backend | Descripción |
|----------|----------------|-------------|
| **Desarrollo** | `http://localhost:3000` | Servidor local |
| **Staging** | `https://staging-api.partyapp.com` | Servidor de pruebas |
| **Producción** | `https://api.partyapp.com` | Servidor de producción |

### Configuración del Servidor Backend

El backend debe estar configurado para:

1. **CORS**: Permitir peticiones desde el frontend
2. **Puerto**: 3000 (desarrollo) o puerto configurado
3. **API Base**: `/api/v1`

```javascript
// Ejemplo de configuración CORS en el backend
app.use(cors({
  origin: [
    'http://localhost:4200', // Angular dev server
    'https://partyapp.com',  // Producción
    'https://staging.partyapp.com' // Staging
  ],
  credentials: true
}));
```

## 🚀 Servicios de API

### ApiService

El `ApiService` maneja todas las peticiones HTTP al backend:

```typescript
// Ejemplo de uso
this.apiService.post<User>('auth/login', { email, password })
  .subscribe({
    next: (response) => {
      // Manejar respuesta exitosa
    },
    error: (error) => {
      // Manejar error
    }
  });
```

### Métodos Disponibles

- `get<T>(endpoint, params?)` - Peticiones GET
- `post<T>(endpoint, data?)` - Peticiones POST
- `put<T>(endpoint, data?)` - Peticiones PUT
- `patch<T>(endpoint, data?)` - Peticiones PATCH
- `delete<T>(endpoint)` - Peticiones DELETE
- `uploadFile<T>(endpoint, file)` - Subir archivos
- `uploadFiles<T>(endpoint, files)` - Subir múltiples archivos

## 🔐 Autenticación

### Manejo de Tokens

El sistema maneja automáticamente:

1. **Almacenamiento**: Tokens en localStorage
2. **Headers**: Inclusión automática en peticiones
3. **Renovación**: Refresh tokens automático
4. **Expiración**: Logout automático

### Configuración de Auth

```typescript
auth: {
  tokenKey: 'authToken',        // Clave del token JWT
  userKey: 'userData',          // Clave de datos del usuario
  refreshTokenKey: 'refreshToken', // Clave del refresh token
  tokenExpiryKey: 'tokenExpiry'    // Clave de expiración
}
```

## 📡 Endpoints del Backend

### Estructura de Respuesta

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

### Endpoints Principales

#### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrarse
- `POST /api/auth/logout` - Cerrar sesión
- `POST /api/auth/refresh` - Renovar token

#### Usuarios
- `GET /api/users/profile` - Obtener perfil
- `PUT /api/users/profile` - Actualizar perfil
- `PUT /api/users/change-password` - Cambiar contraseña
- `DELETE /api/users/account` - Eliminar cuenta

#### Proveedores
- `GET /api/providers/profile` - Perfil del proveedor
- `PUT /api/providers/profile` - Actualizar perfil
- `GET /api/providers/services` - Servicios del proveedor
- `POST /api/providers/services` - Crear servicio
- `PUT /api/providers/services/:id` - Actualizar servicio
- `DELETE /api/providers/services/:id` - Eliminar servicio

#### Servicios
- `GET /api/services` - Listar servicios
- `GET /api/services/:id` - Detalles del servicio
- `GET /api/services/search` - Buscar servicios
- `GET /api/services/categories` - Categorías

#### Pedidos
- `POST /api/orders` - Crear pedido
- `GET /api/orders` - Listar pedidos
- `GET /api/orders/:id` - Detalles del pedido
- `PUT /api/orders/:id/status` - Actualizar estado

## 🛠️ Configuración de Desarrollo

### 1. Iniciar el Backend

```bash
# En el directorio del backend
npm install
npm run dev
# El backend estará en http://localhost:3000
```

### 2. Iniciar el Frontend

```bash
# En el directorio party-app-angular
npm install
npm start
# El frontend estará en http://localhost:4200
```

### 3. Verificar Conexión

El frontend automáticamente:
- Usará datos mock en desarrollo
- Intentará conectar al backend en producción
- Manejará errores de conexión

## 🔄 Cambios de Ambiente

### Desarrollo a Producción

1. **Build de producción**:
   ```bash
   npm run build
   ```

2. **Configuración automática**:
   - Angular CLI usa `environment.prod.ts`
   - URLs cambian automáticamente
   - Logging se reduce

### Variables de Entorno

Para configuraciones dinámicas, puedes usar variables de entorno:

```bash
# En el backend
export NODE_ENV=production
export PORT=3000
export DATABASE_URL=your_database_url

# En el frontend (angular.json)
"configurations": {
  "production": {
    "fileReplacements": [
      {
        "replace": "src/environments/environment.ts",
        "with": "src/environments/environment.prod.ts"
      }
    ]
  }
}
```

## 🐛 Troubleshooting

### Problemas Comunes

1. **CORS Error**:
   - Verificar configuración CORS en el backend
   - Asegurar que las URLs estén permitidas

2. **Connection Refused**:
   - Verificar que el backend esté ejecutándose
   - Verificar el puerto en la configuración

3. **Token Expired**:
   - El sistema maneja automáticamente la renovación
   - Si falla, redirige al login

4. **API Not Found**:
   - Verificar que los endpoints existan en el backend
   - Verificar la versión de la API

### Logs de Debug

En desarrollo, los logs están habilitados:

```typescript
logging: {
  level: 'debug',
  enableConsole: true,
  enableRemote: false
}
```

En producción, solo errores:

```typescript
logging: {
  level: 'error',
  enableConsole: false,
  enableRemote: true
}
```

## 📚 Recursos Adicionales

- [Angular Environment Configuration](https://angular.io/guide/build#configuring-application-environments)
- [Angular HttpClient](https://angular.io/guide/http)
- [CORS Configuration](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [JWT Authentication](https://jwt.io/)

## 🤝 Contribución

Para agregar nuevos endpoints o configuraciones:

1. Actualizar `API_ENDPOINTS` en `api-endpoints.ts`
2. Agregar métodos en `ApiService` si es necesario
3. Actualizar la documentación
4. Probar en todos los ambientes
