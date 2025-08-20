# Guía de Desarrollo - PartyApp

## Configuración del Entorno

### Prerrequisitos
- Node.js 20.17.0 o superior
- npm o yarn
- Git

### Instalación Inicial

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd party-app-angular
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Verificar instalación**
   ```bash
   ng version
   ```

## Comandos de Desarrollo

### Servidor de Desarrollo
```bash
npm start
# o
ng serve
```
- URL: http://localhost:4200
- Hot reload activado
- Source maps habilitados

### Construcción
```bash
# Desarrollo
npm run build

# Producción
npm run build:prod
```

### Testing
```bash
# Unit tests
npm test

# E2E tests
npm run e2e

# Coverage
npm run test:coverage
```

### Linting
```bash
# Verificar código
npm run lint

# Corregir automáticamente
npm run lint:fix
```

## Estructura de Archivos

### Componentes
```
src/app/pages/
├── home/                 # Página principal
│   ├── home.component.ts
│   └── home.component.css
├── provider/            # Página del proveedor
│   ├── provider.component.ts
│   └── provider.component.css
├── cart/                # Página del carrito
│   ├── cart.component.ts
│   └── cart.component.css
├── checkout/            # Página de checkout
│   ├── checkout.component.ts
│   └── checkout.component.css
└── confirmation/        # Página de confirmación
    ├── confirmation.component.ts
    └── confirmation.component.css
```

### Servicios
```
src/app/services/
├── data.service.ts      # Datos mock
└── cart.service.ts      # Gestión del carrito
```

### Modelos
```
src/app/models/
└── service.model.ts     # Interfaces TypeScript
```

### Componentes Compartidos
```
src/app/shared/
├── header.component.ts
└── image-with-fallback.component.ts
```

## Convenciones de Código

### Nomenclatura
- **Componentes**: `kebab-case` (ej: `home.component.ts`)
- **Servicios**: `kebab-case` (ej: `data.service.ts`)
- **Interfaces**: `PascalCase` (ej: `Service`, `Provider`)
- **Variables**: `camelCase` (ej: `cartItems`, `userInfo`)

### Estructura de Componentes
```typescript
@Component({
  selector: 'app-component-name',
  standalone: true,
  imports: [CommonModule, ...],
  template: `...`,
  styles: [`...`]
})
export class ComponentNameComponent implements OnInit {
  // Properties
  public property: Type = defaultValue;
  
  // Constructor
  constructor(private service: Service) {}
  
  // Lifecycle hooks
  ngOnInit(): void {}
  
  // Public methods
  public methodName(): void {}
  
  // Private methods
  private privateMethod(): void {}
}
```

### Estructura de Servicios
```typescript
@Injectable({
  providedIn: 'root'
})
export class ServiceName {
  // Private properties
  private data = new BehaviorSubject<Type[]>([]);
  
  // Public observables
  public data$ = this.data.asObservable();
  
  // Public methods
  public getData(): Observable<Type[]> {
    return this.data$;
  }
  
  // Private methods
  private updateData(newData: Type[]): void {
    this.data.next(newData);
  }
}
```

## Estilos y CSS

### Variables CSS
```css
:root {
  --orange-primary: #ff6b35;
  --orange-light: #ff8c5a;
  --yellow-primary: #ffd23f;
  --yellow-light: #ffe066;
  --pink-primary: #ffb3ba;
  --pink-light: #ffccd0;
}
```

### Clases Utilitarias
```css
.text-orange { color: var(--orange-primary); }
.bg-orange { background-color: var(--orange-primary); }
.bg-orange-light { background-color: var(--orange-light); }
```

### Responsive Design
```css
/* Mobile first */
.component {
  /* Estilos base para mobile */
}

/* Tablet */
@media (min-width: 768px) {
  .component {
    /* Estilos para tablet */
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .component {
    /* Estilos para desktop */
  }
}
```

## Angular Material

### Importación de Módulos
```typescript
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
```

### Uso de Componentes
```html
<mat-card>
  <mat-card-header>
    <mat-card-title>Título</mat-card-title>
  </mat-card-header>
  <mat-card-content>
    Contenido
  </mat-card-content>
</mat-card>

<button mat-raised-button color="primary">
  Botón
</button>

<mat-icon>star</mat-icon>
```

## Gestión de Estado

### BehaviorSubject
```typescript
private cartItems = new BehaviorSubject<CartItem[]>([]);
public cartItems$ = this.cartItems.asObservable();

// Actualizar estado
this.cartItems.next(newItems);

// Suscribirse
this.cartItems$.subscribe(items => {
  // Manejar cambios
});
```

### LocalStorage
```typescript
// Guardar
localStorage.setItem('key', JSON.stringify(data));

// Cargar
const data = JSON.parse(localStorage.getItem('key') || '[]');
```

## Navegación

### Router
```typescript
// Navegar
this.router.navigate(['/route']);

// Con parámetros
this.router.navigate(['/provider', providerId]);

// Con estado
this.router.navigate(['/confirmation'], { 
  state: { order: orderData } 
});
```

### Obtener Parámetros
```typescript
constructor(private route: ActivatedRoute) {}

ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
}
```

## Testing

### Unit Tests
```typescript
describe('ComponentName', () => {
  let component: ComponentNameComponent;
  let fixture: ComponentFixture<ComponentNameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentNameComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentNameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### Service Tests
```typescript
describe('ServiceName', () => {
  let service: ServiceName;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceName);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
```

## Debugging

### Console Logs
```typescript
console.log('Debug info:', data);
console.error('Error:', error);
console.warn('Warning:', warning);
```

### Angular DevTools
- Instalar extensión del navegador
- Inspeccionar componentes
- Ver estado de servicios

### Source Maps
- Habilitados en desarrollo
- Deshabilitados en producción

## Performance

### Lazy Loading
```typescript
const routes: Routes = [
  {
    path: 'feature',
    loadChildren: () => import('./feature/feature.module').then(m => m.FeatureModule)
  }
];
```

### OnPush Strategy
```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### TrackBy Functions
```html
<div *ngFor="let item of items; trackBy: trackByFn">
  {{ item.name }}
</div>
```

```typescript
trackByFn(index: number, item: any): any {
  return item.id;
}
```

## Deployment

### Build de Producción
```bash
npm run build:prod
```

### Optimizaciones
- Tree shaking
- Minificación
- Compresión gzip
- Service workers (PWA)

### Variables de Entorno
```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};

// environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.partyapp.com'
};
```

## Troubleshooting

### Errores Comunes

1. **Module not found**
   ```bash
   npm install
   ```

2. **Port already in use**
   ```bash
   ng serve --port 4201
   ```

3. **TypeScript errors**
   ```bash
   npm run lint:fix
   ```

4. **Build errors**
   ```bash
   npm run build --verbose
   ```

### Logs de Desarrollo
```bash
# Ver logs detallados
ng serve --verbose

# Ver logs de build
npm run build --verbose
```

## Recursos Útiles

- [Angular Documentation](https://angular.dev/)
- [Angular Material](https://material.angular.io/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)

## Contribución

1. Crear rama feature
2. Implementar cambios
3. Ejecutar tests
4. Crear pull request
5. Code review
6. Merge

## Contacto

Para dudas o problemas:
- Crear issue en GitHub
- Contactar al equipo de desarrollo
- Revisar documentación

