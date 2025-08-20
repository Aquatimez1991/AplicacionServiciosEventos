# PartyApp - Aplicación de Servicios de Eventos

## Descripción

PartyApp es una aplicación web para organizar eventos y contratar servicios de proveedores especializados. La aplicación permite a los usuarios explorar proveedores, agregar servicios al carrito, y completar el proceso de compra.

## Tecnologías Utilizadas

- **Angular CLI 19** - Framework principal
- **Angular Material 19** - Componentes de UI
- **TypeScript** - Lenguaje de programación
- **CSS3** - Estilos y diseño responsivo
- **Node.js 20.17.0** - Entorno de ejecución

## Estructura del Proyecto

```
party-app-angular/
├── src/
│   ├── app/
│   │   ├── components/          # Componentes reutilizables
│   │   ├── pages/              # Páginas principales
│   │   │   ├── home/           # Página principal
│   │   │   ├── provider/       # Página del proveedor
│   │   │   ├── cart/           # Página del carrito
│   │   │   ├── checkout/       # Página de checkout
│   │   │   └── confirmation/   # Página de confirmación
│   │   ├── shared/             # Componentes compartidos
│   │   ├── models/             # Interfaces y tipos
│   │   ├── services/           # Servicios de datos
│   │   └── guards/             # Guards de navegación
│   ├── styles.css              # Estilos globales
│   └── main.ts                 # Punto de entrada
├── package.json
└── README.md
```

## Características

### ✅ Implementadas
- [x] Navegación entre páginas
- [x] Lista de proveedores con filtros
- [x] Detalles del proveedor y servicios
- [x] Carrito de compras funcional
- [x] Formulario de checkout
- [x] Confirmación de pedido
- [x] Diseño responsivo
- [x] Componentes standalone
- [x] Servicios inyectables
- [x] Gestión de estado con observables

### 🔄 Pendientes (Backend)
- [ ] Autenticación de usuarios
- [ ] Base de datos de proveedores
- [ ] Sistema de pagos real
- [ ] Notificaciones por email
- [ ] Panel de administración
- [ ] Sistema de reseñas
- [ ] Geolocalización

## Instalación y Ejecución

### Prerrequisitos
- Node.js 20.17.0 o superior
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd party-app-angular
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm start
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:4200
   ```

### Comandos disponibles

```bash
# Desarrollo
npm start          # Ejecutar servidor de desarrollo
npm run build      # Construir para producción
npm run test       # Ejecutar tests
npm run lint       # Ejecutar linter

# Producción
npm run build:prod # Construir optimizado
npm run serve:prod # Servir build de producción
```

## Arquitectura

### Componentes Standalone
Todos los componentes están configurados como standalone, lo que permite:
- Mejor tree-shaking
- Lazy loading más eficiente
- Dependencias explícitas
- Mejor mantenibilidad

### Servicios
- **DataService**: Maneja los datos mock de proveedores y categorías
- **CartService**: Gestiona el carrito de compras y órdenes

### Modelos de Datos
```typescript
interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  duration?: string;
}

interface Provider {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  location: string;
  services: Service[];
}

interface CartItem extends Service {
  quantity: number;
  providerId: string;
  providerName: string;
}
```

## Rutas de la Aplicación

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/` | HomeComponent | Página principal con lista de proveedores |
| `/provider/:id` | ProviderComponent | Detalles del proveedor y servicios |
| `/cart` | CartComponent | Carrito de compras |
| `/checkout` | CheckoutComponent | Formulario de información personal y pago |
| `/confirmation` | ConfirmationComponent | Confirmación del pedido |

## Endpoints del Backend (Futuro)

### Categorías
- `GET /api/categories` - Obtener todas las categorías
- `GET /api/categories/:id` - Obtener categoría específica

### Proveedores
- `GET /api/providers` - Obtener todos los proveedores
- `GET /api/providers/:id` - Obtener proveedor específico
- `GET /api/providers?category=:category&search=:search` - Filtrar proveedores

### Servicios
- `GET /api/services` - Obtener todos los servicios
- `GET /api/services/:id` - Obtener servicio específico
- `GET /api/providers/:id/services` - Servicios de un proveedor

### Carrito
- `POST /api/cart/add` - Agregar item al carrito
- `PUT /api/cart/update/:itemId` - Actualizar cantidad
- `DELETE /api/cart/remove/:itemId` - Remover item
- `DELETE /api/cart/clear` - Limpiar carrito

### Órdenes
- `POST /api/orders` - Crear nueva orden
- `GET /api/orders/:id` - Obtener orden específica
- `GET /api/orders` - Listar órdenes del usuario
- `PUT /api/orders/:id/status` - Actualizar estado

### Usuarios
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/users/profile` - Perfil del usuario
- `PUT /api/users/profile` - Actualizar perfil

## Estilos y Diseño

### Paleta de Colores
- **Naranja Principal**: `#ff6b35`
- **Naranja Claro**: `#ff8c5a`
- **Amarillo**: `#ffd23f`
- **Amarillo Claro**: `#ffe066`
- **Rosa**: `#ffb3ba`
- **Rosa Claro**: `#ffccd0`

### Diseño Responsivo
- Mobile-first approach
- Breakpoint principal: 480px
- Componentes adaptables a diferentes tamaños

## Mejores Prácticas Implementadas

### ✅ Código
- TypeScript strict mode
- Interfaces bien definidas
- Componentes standalone
- Servicios inyectables
- Observables para gestión de estado
- Lazy loading preparado

### ✅ Arquitectura
- Separación de responsabilidades
- Componentes reutilizables
- Servicios modulares
- Rutas organizadas
- Estructura escalable

### ✅ UX/UI
- Diseño consistente
- Navegación intuitiva
- Feedback visual
- Estados de carga
- Manejo de errores

## Próximos Pasos

### Backend Development
1. **Configurar base de datos**
   - PostgreSQL o MongoDB
   - Migraciones y seeders
   - Modelos de datos

2. **API REST**
   - Express.js o NestJS
   - Autenticación JWT
   - Validación de datos
   - Middleware de seguridad

3. **Integración de pagos**
   - WebPay o similar
   - Manejo de transacciones
   - Confirmaciones automáticas

4. **Notificaciones**
   - Email con Nodemailer
   - SMS con Twilio
   - Push notifications

### Frontend Enhancements
1. **PWA Features**
   - Service workers
   - Offline functionality
   - Push notifications

2. **Performance**
   - Lazy loading de imágenes
   - Code splitting
   - Bundle optimization

3. **Testing**
   - Unit tests
   - Integration tests
   - E2E tests

## Contribución

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## Contacto

- **Desarrollador**: [Tu Nombre]
- **Email**: [tu-email@ejemplo.com]
- **Proyecto**: [https://github.com/tu-usuario/party-app-angular]

---

**Nota**: Este proyecto está en desarrollo activo. Las funcionalidades del backend están marcadas como pendientes y se implementarán en futuras versiones.
