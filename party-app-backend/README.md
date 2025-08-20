# PartyApp Backend - API REST con Spring Boot

## 📋 Descripción

Backend de la aplicación PartyApp desarrollado con **Spring Boot 3.x**, **Java 17**, **PostgreSQL** y **Flyway** para la gestión de base de datos. Esta API REST proporciona todos los endpoints necesarios para el frontend Angular.

## 🏗️ Arquitectura del Proyecto

```
party-app-backend/
├── src/
│   ├── main/
│   │   ├── java/com/partyapp/
│   │   │   ├── PartyAppApplication.java
│   │   │   ├── domain/
│   │   │   │   ├── entities/
│   │   │   │   ├── dto/
│   │   │   │   ├── repositories/
│   │   │   │   └── services/
│   │   │   ├── controllers/
│   │   │   ├── infra/
│   │   │   │   ├── security/
│   │   │   │   ├── exceptions/
│   │   │   │   └── config/
│   │   │   └── utils/
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       ├── application-prod.yml
│   │       └── db/migration/
│   └── test/
├── pom.xml
├── Dockerfile
└── docker-compose.yml
```

## 🛠️ Tecnologías Utilizadas

### Core Framework
- **Spring Boot 3.2.x** - Framework principal
- **Java 17** - Lenguaje de programación
- **Spring Security** - Autenticación y autorización
- **Spring Data JPA** - Persistencia de datos
- **Spring Web** - API REST

### Base de Datos
- **PostgreSQL 15** - Base de datos principal
- **Flyway** - Migración de base de datos
- **H2** - Base de datos para tests

### Seguridad
- **JWT (JSON Web Tokens)** - Autenticación stateless
- **BCrypt** - Encriptación de contraseñas
- **Spring Security** - Configuración de seguridad

### Documentación
- **SpringDoc OpenAPI 3** - Documentación de API
- **Swagger UI** - Interfaz de documentación

### Herramientas
- **Maven** - Gestión de dependencias
- **Docker** - Containerización
- **Lombok** - Reducción de código boilerplate

## 🚀 Configuración Inicial

### Prerrequisitos

- **Java 17** o superior
- **Maven 3.8+**
- **PostgreSQL 15**
- **Docker** (opcional)

### Instalación

1. **Clonar el repositorio:**
```bash
git clone https://github.com/your-username/party-app-backend.git
cd party-app-backend
```

2. **Configurar base de datos PostgreSQL:**
```sql
CREATE DATABASE partyapp_db;
CREATE USER partyapp_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE partyapp_db TO partyapp_user;
```

3. **Configurar variables de entorno:**
```bash
# Crear archivo .env
cp .env.example .env

# Editar variables
DB_HOST=localhost
DB_PORT=5432
DB_NAME=partyapp_db
DB_USERNAME=partyapp_user
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key_here
```

4. **Ejecutar migraciones:**
```bash
mvn flyway:migrate
```

5. **Ejecutar la aplicación:**
```bash
# Desarrollo
mvn spring-boot:run

# O con Maven
mvn clean install
java -jar target/party-app-backend-1.0.0.jar
```

## 📊 Estructura de Base de Datos

### Diagrama ER

```mermaid
erDiagram
    USUARIOS {
        bigint id PK
        varchar nombre
        varchar email UK
        varchar password
        varchar role
        varchar telefono
        varchar direccion
        varchar avatar
        timestamp created_at
        timestamp updated_at
        boolean activo
    }
    
    PROVEEDORES {
        bigint id PK
        bigint usuario_id FK
        varchar nombre_negocio
        text descripcion
        varchar categoria
        decimal rating
        int review_count
        boolean verificado
        timestamp created_at
        timestamp updated_at
    }
    
    SERVICIOS {
        bigint id PK
        bigint proveedor_id FK
        varchar nombre
        text descripcion
        decimal precio
        varchar duracion
        varchar imagen
        varchar categoria
        boolean activo
        timestamp created_at
        timestamp updated_at
    }
    
    CATEGORIAS {
        bigint id PK
        varchar nombre
        varchar descripcion
        varchar icono
        boolean activo
        timestamp created_at
    }
    
    PEDIDOS {
        bigint id PK
        bigint usuario_id FK
        decimal total
        varchar metodo_pago
        varchar estado
        timestamp created_at
        timestamp updated_at
    }
    
    PEDIDO_ITEMS {
        bigint id PK
        bigint pedido_id FK
        bigint servicio_id FK
        int cantidad
        decimal precio_unitario
        decimal subtotal
    }
    
    RESENAS {
        bigint id PK
        bigint usuario_id FK
        bigint servicio_id FK
        int calificacion
        text comentario
        timestamp created_at
        timestamp updated_at
    }
    
    USUARIOS ||--o{ PEDIDOS : "realiza"
    USUARIOS ||--o{ RESENAS : "escribe"
    PROVEEDORES ||--o{ SERVICIOS : "ofrece"
    PROVEEDORES ||--|| USUARIOS : "pertenece"
    PEDIDOS ||--o{ PEDIDO_ITEMS : "contiene"
    SERVICIOS ||--o{ PEDIDO_ITEMS : "incluido_en"
    SERVICIOS ||--o{ RESENAS : "recibe"
    CATEGORIAS ||--o{ SERVICIOS : "categoriza"
```

## 🔐 Configuración de Seguridad

### Estructura de Seguridad

```
infra/security/
├── SecurityConfig.java              # Configuración principal
├── JwtAuthenticationFilter.java     # Filtro JWT
├── JwtTokenProvider.java           # Generación/validación JWT
├── CustomUserDetailsService.java   # Servicio de usuarios
├── CustomAccessDeniedHandler.java  # Manejo acceso denegado
├── CustomAuthenticationEntryPoint.java # Punto de entrada auth
└── SecurityUtils.java              # Utilidades de seguridad
```

### Configuración JWT

```java
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/public/**").permitAll()
                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
            .exceptionHandling(exceptions -> exceptions
                .authenticationEntryPoint(authenticationEntryPoint)
                .accessDeniedHandler(accessDeniedHandler)
            );
        
        return http.build();
    }
}
```

### CORS Configuration

```java
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    configuration.setAllowedOriginPatterns(Arrays.asList(
        "http://localhost:4200",     // Angular dev
        "https://partyapp.com",      // Producción
        "https://staging.partyapp.com" // Staging
    ));
    configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "PATCH"));
    configuration.setAllowedHeaders(Arrays.asList("*"));
    configuration.setAllowCredentials(true);
    
    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", configuration);
    return source;
}
```

## 📡 Endpoints de la API

### Autenticación

| Método | Endpoint | Descripción | Request Body |
|--------|----------|-------------|--------------|
| `POST` | `/api/auth/login` | Iniciar sesión | `{email, password}` |
| `POST` | `/api/auth/register` | Registrarse | `{name, email, password, role}` |
| `POST` | `/api/auth/logout` | Cerrar sesión | - |
| `POST` | `/api/auth/refresh` | Renovar token | `{refreshToken}` |
| `POST` | `/api/auth/forgot-password` | Recuperar contraseña | `{email}` |
| `POST` | `/api/auth/reset-password` | Resetear contraseña | `{token, newPassword}` |

### Usuarios

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/users/profile` | Obtener perfil | ✅ |
| `PUT` | `/api/users/profile` | Actualizar perfil | ✅ |
| `PUT` | `/api/users/change-password` | Cambiar contraseña | ✅ |
| `DELETE` | `/api/users/account` | Eliminar cuenta | ✅ |
| `GET` | `/api/users/orders` | Historial de pedidos | ✅ |
| `POST` | `/api/users/avatar` | Subir avatar | ✅ |

### Proveedores

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/providers/profile` | Perfil del proveedor | ✅ |
| `PUT` | `/api/providers/profile` | Actualizar perfil | ✅ |
| `GET` | `/api/providers/services` | Servicios del proveedor | ✅ |
| `POST` | `/api/providers/services` | Crear servicio | ✅ |
| `PUT` | `/api/providers/services/{id}` | Actualizar servicio | ✅ |
| `DELETE` | `/api/providers/services/{id}` | Eliminar servicio | ✅ |
| `GET` | `/api/providers/orders` | Pedidos recibidos | ✅ |
| `GET` | `/api/providers/statistics` | Estadísticas | ✅ |

### Servicios

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/services` | Listar servicios | ❌ |
| `GET` | `/api/services/{id}` | Detalles del servicio | ❌ |
| `GET` | `/api/services/search` | Buscar servicios | ❌ |
| `GET` | `/api/services/categories` | Categorías | ❌ |
| `GET` | `/api/services/popular` | Servicios populares | ❌ |
| `GET` | `/api/services/provider/{providerId}` | Por proveedor | ❌ |
| `GET` | `/api/services/category/{categoryId}` | Por categoría | ❌ |

### Pedidos

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/orders` | Crear pedido | ✅ |
| `GET` | `/api/orders` | Listar pedidos | ✅ |
| `GET` | `/api/orders/{id}` | Detalles del pedido | ✅ |
| `PUT` | `/api/orders/{id}/status` | Actualizar estado | ✅ |
| `POST` | `/api/orders/{id}/cancel` | Cancelar pedido | ✅ |
| `POST` | `/api/orders/{id}/payment` | Procesar pago | ✅ |

### Carrito

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/cart` | Obtener carrito | ✅ |
| `POST` | `/api/cart/items` | Agregar item | ✅ |
| `PUT` | `/api/cart/items/{id}` | Actualizar item | ✅ |
| `DELETE` | `/api/cart/items/{id}` | Remover item | ✅ |
| `DELETE` | `/api/cart/clear` | Limpiar carrito | ✅ |
| `POST` | `/api/cart/coupon` | Aplicar cupón | ✅ |

### Reseñas

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/services/{serviceId}/reviews` | Listar reseñas | ❌ |
| `POST` | `/api/services/{serviceId}/reviews` | Crear reseña | ✅ |
| `PUT` | `/api/reviews/{id}` | Actualizar reseña | ✅ |
| `DELETE` | `/api/reviews/{id}` | Eliminar reseña | ✅ |
| `GET` | `/api/users/reviews` | Mis reseñas | ✅ |

## 🗄️ Migraciones de Base de Datos

### Estructura de Migraciones

```
resources/db/migration/
├── V1__create_table_usuarios.sql
├── V2__create_table_categorias.sql
├── V3__create_table_proveedores.sql
├── V4__create_table_servicios.sql
├── V5__create_table_pedidos.sql
├── V6__create_table_pedido_items.sql
├── V7__create_table_resenas.sql
├── V8__insert_categorias_default.sql
├── V9__insert_usuarios_test.sql
└── V10__create_indexes.sql
```

### Ejemplo de Migración

```sql
-- V1__create_table_usuarios.sql
CREATE TABLE usuarios (
    id BIGSERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    telefono VARCHAR(20),
    direccion TEXT,
    avatar VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_role ON usuarios(role);
CREATE INDEX idx_usuarios_activo ON usuarios(activo);
```

## 🔧 Configuración de Aplicación

### application.yml

```yaml
spring:
  application:
    name: party-app-backend
  
  profiles:
    active: dev
  
  datasource:
    url: jdbc:postgresql://${DB_HOST:localhost}:${DB_PORT:5432}/${DB_NAME:partyapp_db}
    username: ${DB_USERNAME:partyapp_user}
    password: ${DB_PASSWORD:password}
    driver-class-name: org.postgresql.Driver
  
  jpa:
    hibernate:
      ddl-auto: validate
    show-sql: false
    properties:
      hibernate:
        dialect: org.hibernate.dialect.PostgreSQLDialect
        format_sql: true
  
  flyway:
    enabled: true
    locations: classpath:db/migration
    baseline-on-migrate: true
  
  security:
    jwt:
      secret: ${JWT_SECRET:your_jwt_secret_key_here}
      expiration: 86400000 # 24 horas
      refresh-expiration: 604800000 # 7 días

server:
  port: ${PORT:3000}
  servlet:
    context-path: /api

springdoc:
  api-docs:
    path: /v3/api-docs
  swagger-ui:
    path: /swagger-ui.html
    operationsSorter: method

logging:
  level:
    com.partyapp: DEBUG
    org.springframework.security: DEBUG
  pattern:
    console: "%d{yyyy-MM-dd HH:mm:ss} - %msg%n"
```

### Variables de Entorno

```bash
# Base de Datos
DB_HOST=localhost
DB_PORT=5432
DB_NAME=partyapp_db
DB_USERNAME=partyapp_user
DB_PASSWORD=your_secure_password

# JWT
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random

# Servidor
PORT=3000
NODE_ENV=development

# Email (opcional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

## 🧪 Testing

### Estructura de Tests

```
src/test/
├── java/com/partyapp/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   └── integration/
└── resources/
    ├── application-test.yml
    └── data/
```

### Ejecutar Tests

```bash
# Todos los tests
mvn test

# Tests de integración
mvn test -Dtest=*IntegrationTest

# Tests con cobertura
mvn test jacoco:report
```

### Ejemplo de Test

```java
@SpringBootTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@TestPropertySource(locations = "classpath:application-test.yml")
class AuthControllerIntegrationTest {
    
    @Autowired
    private TestRestTemplate restTemplate;
    
    @Test
    void testLoginSuccess() {
        LoginRequest request = new LoginRequest("test@example.com", "password");
        
        ResponseEntity<AuthResponse> response = restTemplate.postForEntity(
            "/api/auth/login", 
            request, 
            AuthResponse.class
        );
        
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody().getToken());
    }
}
```

## 🐳 Docker

### Dockerfile

```dockerfile
FROM openjdk:17-jdk-slim

WORKDIR /app

COPY target/party-app-backend-1.0.0.jar app.jar

EXPOSE 3000

ENTRYPOINT ["java", "-jar", "app.jar"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DB_HOST=postgres
      - DB_PORT=5432
      - DB_NAME=partyapp_db
      - DB_USERNAME=partyapp_user
      - DB_PASSWORD=password
      - JWT_SECRET=your_jwt_secret
    depends_on:
      - postgres
    networks:
      - partyapp-network

  postgres:
    image: postgres:15
    environment:
      - POSTGRES_DB=partyapp_db
      - POSTGRES_USER=partyapp_user
      - POSTGRES_PASSWORD=password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - partyapp-network

volumes:
  postgres_data:

networks:
  partyapp-network:
    driver: bridge
```

### Comandos Docker

```bash
# Construir y ejecutar
docker-compose up --build

# Solo ejecutar
docker-compose up -d

# Detener
docker-compose down

# Ver logs
docker-compose logs -f app
```

## 📚 Documentación de API

### Swagger UI

Una vez ejecutada la aplicación, la documentación estará disponible en:

- **Desarrollo**: http://localhost:3000/api/swagger-ui.html
- **Producción**: https://api.partyapp.com/api/swagger-ui.html

### Ejemplo de Documentación

```java
@RestController
@RequestMapping("/api/auth")
@Tag(name = "Autenticación", description = "Endpoints de autenticación")
public class AuthController {
    
    @PostMapping("/login")
    @Operation(summary = "Iniciar sesión", description = "Autentica un usuario y retorna un token JWT")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Login exitoso"),
        @ApiResponse(responseCode = "401", description = "Credenciales inválidas"),
        @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos")
    })
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        // Implementación
    }
}
```

## 🔄 CI/CD

### GitHub Actions

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_DB: partyapp_test
          POSTGRES_USER: test_user
          POSTGRES_PASSWORD: test_password
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432

    steps:
    - uses: actions/checkout@v3
    
    - name: Set up JDK 17
      uses: actions/setup-java@v3
      with:
        java-version: '17'
        distribution: 'temurin'
    
    - name: Run tests
      run: mvn test
    
    - name: Build with Maven
      run: mvn clean package -DskipTests

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - name: Deploy to production
      run: echo "Deploy to production server"
```

## 🚀 Despliegue

### Producción

1. **Configurar servidor:**
```bash
# Instalar Java 17
sudo apt update
sudo apt install openjdk-17-jdk

# Instalar PostgreSQL
sudo apt install postgresql postgresql-contrib
```

2. **Configurar base de datos:**
```sql
CREATE DATABASE partyapp_prod;
CREATE USER partyapp_prod WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE partyapp_prod TO partyapp_prod;
```

3. **Configurar aplicación:**
```bash
# Crear archivo de configuración
sudo nano /etc/partyapp/application-prod.yml

# Configurar variables de entorno
export DB_HOST=localhost
export DB_PORT=5432
export DB_NAME=partyapp_prod
export DB_USERNAME=partyapp_prod
export DB_PASSWORD=secure_password
export JWT_SECRET=your_production_jwt_secret
```

4. **Ejecutar aplicación:**
```bash
# Ejecutar migraciones
java -jar party-app-backend.jar --spring.profiles.active=prod

# O como servicio
sudo systemctl enable partyapp
sudo systemctl start partyapp
```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name api.partyapp.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 🔍 Monitoreo y Logs

### Logs

```bash
# Ver logs de la aplicación
tail -f /var/log/partyapp/application.log

# Ver logs de Spring Boot
journalctl -u partyapp -f
```

### Métricas

```yaml
# application.yml
management:
  endpoints:
    web:
      exposure:
        include: health,metrics,info
  endpoint:
    health:
      show-details: always
```

## 🐛 Troubleshooting

### Problemas Comunes

1. **Error de conexión a base de datos:**
   - Verificar que PostgreSQL esté ejecutándose
   - Verificar credenciales en application.yml
   - Verificar que la base de datos exista

2. **Error de migración Flyway:**
   - Verificar que las migraciones estén en el orden correcto
   - Verificar sintaxis SQL
   - Limpiar tabla flyway_schema_history si es necesario

3. **Error de JWT:**
   - Verificar que JWT_SECRET esté configurado
   - Verificar formato del token
   - Verificar expiración del token

4. **Error de CORS:**
   - Verificar configuración CORS en SecurityConfig
   - Verificar que el frontend esté en los orígenes permitidos

### Comandos Útiles

```bash
# Verificar estado de la aplicación
curl http://localhost:3000/api/actuator/health

# Verificar logs
tail -f logs/application.log

# Reiniciar aplicación
sudo systemctl restart partyapp

# Verificar puertos en uso
netstat -tulpn | grep :3000
```

## 📞 Soporte

Para soporte técnico o preguntas:

- **Email**: support@partyapp.com
- **Documentación**: https://docs.partyapp.com
- **Issues**: https://github.com/your-username/party-app-backend/issues

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

**PartyApp Backend** - Desarrollado con ❤️ usando Spring Boot
