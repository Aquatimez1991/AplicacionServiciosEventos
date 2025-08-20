import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService, ApiResponse } from './api.service';
import { environment } from '../../environments/environment';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'provider';
  phone?: string;
  address?: string;
  avatar?: string;
  createdAt?: Date;
}

export interface Provider extends User {
  role: 'provider';
  businessName?: string;
  description?: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  isVerified?: boolean;
  services?: Service[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  category: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Order {
  id: string;
  items: {
    service: {
      id: string;
      name: string;
      description: string;
      price: number;
      duration: string;
      image: string;
      category: string;
      isActive: boolean;
      createdAt: Date;
    };
    quantity: number;
  }[];
  total: number;
  user: {
    id: number;
    name: string;
    email: string;
    role: 'user' | 'provider';
    phone?: string;
    address?: string;
  };
  paymentMethod: string;
  status: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private apiService: ApiService) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage() {
    const token = localStorage.getItem(environment.auth.tokenKey);
    const userData = localStorage.getItem(environment.auth.userKey);
    
    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        this.currentUserSubject.next(user);
      } catch (error) {
        console.error('Error parsing user data:', error);
        this.clearAuth();
      }
    }
  }

  // Verificar si el usuario está autenticado
  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  // Verificar si el usuario es proveedor
  isProvider(): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === 'provider';
  }

  // Obtener el usuario actual
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Obtener el token de autenticación
  getToken(): string | null {
    return localStorage.getItem(environment.auth.tokenKey);
  }

  // Login
  login(email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    return new Promise((resolve) => {
      // Si estamos en modo desarrollo, usar datos mock
      if (!environment.production) {
        this.mockLogin(email, password).then(resolve);
        return;
      }

      // Llamada real al backend
      this.apiService.post<{ user: User; token: string }>('auth/login', { email, password })
        .subscribe({
          next: (response: ApiResponse<{ user: User; token: string }>) => {
            if (response.success && response.data) {
              const { user, token } = response.data;
              
              // Guardar token y datos del usuario
              localStorage.setItem(environment.auth.tokenKey, token);
              localStorage.setItem(environment.auth.userKey, JSON.stringify(user));
              
              // Actualizar el estado
              this.currentUserSubject.next(user);

              resolve({
                success: true,
                message: response.message || '¡Inicio de sesión exitoso!',
                user: user
              });
            } else {
              resolve({
                success: false,
                message: response.message || 'Error en el inicio de sesión'
              });
            }
          },
          error: (error) => {
            resolve({
              success: false,
              message: error.message || 'Error de conexión'
            });
          }
        });
    });
  }

  // Login mock para desarrollo
  private mockLogin(email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if ((email === 'admin@example.com' && password === 'password') || 
            (email === 'personal' && password === '123') ||
            (email === 'proveedor' && password === '123')) {
          const mockToken = 'mock-jwt-token-' + Date.now();
          let mockUser: User;

          if (email === 'proveedor') {
            mockUser = {
              id: 3,
              name: 'Juan Pérez',
              email: 'juan@proveedor.com',
              role: 'provider',
              phone: '+56 9 5555 1234',
              address: 'Av. Apoquindo 1234, Las Condes',
              avatar: 'https://via.placeholder.com/150/ff6b35/ffffff?text=JP',
              createdAt: new Date('2024-01-10'),
              businessName: 'Diversión Total',
              description: 'Especialistas en entretenimiento para eventos',
              category: 'Entretenimiento',
              rating: 4.6,
              reviewCount: 189,
              isVerified: true,
              services: [
                {
                  id: 'serv-001',
                  name: 'Animador Profesional',
                  description: 'Show de 2 horas con juegos, magia y payasito',
                  price: 65000,
                  duration: '2 horas',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=Animador',
                  category: 'Entretenimiento',
                  isActive: true,
                  createdAt: new Date('2024-01-15')
                },
                {
                  id: 'serv-002',
                  name: 'Equipo de Sonido',
                  description: 'Parlantes, micrófono y música para toda la fiesta',
                  price: 35000,
                  duration: '4 horas',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=Sonido',
                  category: 'Equipamiento',
                  isActive: true,
                  createdAt: new Date('2024-01-20')
                }
              ]
            } as Provider;
          } else if (email === 'personal') {
            mockUser = {
              id: 2,
              name: 'Usuario Personal',
              email: 'personal@example.com',
              role: 'user',
              phone: '+56 9 1234 5678',
              address: 'Av. Providencia 1234, Santiago',
              avatar: 'https://via.placeholder.com/150/ff6b35/ffffff?text=UP',
              createdAt: new Date('2024-01-15')
            };
          } else {
            mockUser = {
              id: 1,
              name: 'Usuario Demo',
              email: email,
              role: 'user',
              phone: '+56 9 8765 4321',
              address: 'Av. Las Condes 5678, Santiago',
              avatar: 'https://via.placeholder.com/150/ff6b35/ffffff?text=UD',
              createdAt: new Date('2024-01-01')
            };
          }

          // Guardar token y datos del usuario
          localStorage.setItem(environment.auth.tokenKey, mockToken);
          localStorage.setItem(environment.auth.userKey, JSON.stringify(mockUser));
          
          // Actualizar el estado
          this.currentUserSubject.next(mockUser);

          resolve({
            success: true,
            message: '¡Inicio de sesión exitoso!',
            user: mockUser
          });
        } else {
          resolve({
            success: false,
            message: 'Credenciales incorrectas. Usa admin@example.com/password, personal/123 o proveedor/123'
          });
        }
      }, 1000);
    });
  }

  // Registro
  register(name: string, email: string, password: string, role: 'user' | 'provider' = 'user', businessData?: any): Promise<{ success: boolean; message: string; user?: User }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: POST /api/auth/register
        // En el backend, esto debería:
        // 1. Validar que el email no exista
        // 2. Hashear la contraseña
        // 3. Crear el usuario en la base de datos
        // 4. Generar un JWT token
        // 5. Retornar el token y datos del usuario

        const mockToken = 'mock-jwt-token-' + Date.now();
        let mockUser: User;

        if (role === 'provider') {
          mockUser = {
            id: Date.now(),
            name: name,
            email: email,
            role: 'provider',
            phone: businessData?.phone || '',
            address: businessData?.address || '',
            avatar: `https://via.placeholder.com/150/ff6b35/ffffff?text=${name.charAt(0).toUpperCase()}`,
            createdAt: new Date(),
            businessName: businessData?.businessName || name,
            description: businessData?.description || '',
            category: businessData?.category || 'General',
            rating: 0,
            reviewCount: 0,
            isVerified: false,
            services: []
          } as Provider;
        } else {
          mockUser = {
            id: Date.now(),
            name: name,
            email: email,
            role: 'user',
            phone: '',
            address: '',
            avatar: `https://via.placeholder.com/150/ff6b35/ffffff?text=${name.charAt(0).toUpperCase()}`,
            createdAt: new Date()
          };
        }

        // Guardar token y datos del usuario
        localStorage.setItem('authToken', mockToken);
        localStorage.setItem('userData', JSON.stringify(mockUser));
        
        // Actualizar el estado
        this.currentUserSubject.next(mockUser);

        resolve({
          success: true,
          message: `¡Registro exitoso! Bienvenido a PartyApp${role === 'provider' ? ' como proveedor' : ''}`,
          user: mockUser
        });
      }, 1000);
    });
  }

  // Actualizar perfil de usuario
  updateProfile(userData: Partial<User>): Promise<{ success: boolean; message: string; user?: User }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: PUT /api/users/profile
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Actualizar los datos del usuario en la base de datos
        // 3. Retornar el usuario actualizado

        const currentUser = this.currentUserSubject.value;
        if (!currentUser) {
          resolve({
            success: false,
            message: 'Usuario no autenticado'
          });
          return;
        }

        const updatedUser: User = {
          ...currentUser,
          ...userData
        };

        // Guardar datos actualizados
        localStorage.setItem('userData', JSON.stringify(updatedUser));
        
        // Actualizar el estado
        this.currentUserSubject.next(updatedUser);

        resolve({
          success: true,
          message: 'Perfil actualizado exitosamente',
          user: updatedUser
        });
      }, 1000);
    });
  }

  // Actualizar perfil de proveedor
  updateProviderProfile(providerData: Partial<Provider>): Promise<{ success: boolean; message: string; user?: Provider }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: PUT /api/providers/profile
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Verificar que el usuario es proveedor
        // 3. Actualizar los datos del proveedor en la base de datos
        // 4. Retornar el proveedor actualizado

        const currentUser = this.currentUserSubject.value as Provider;
        if (!currentUser || currentUser.role !== 'provider') {
          resolve({
            success: false,
            message: 'Usuario no autorizado'
          });
          return;
        }

        const updatedProvider: Provider = {
          ...currentUser,
          ...providerData
        };

        // Guardar datos actualizados
        localStorage.setItem('userData', JSON.stringify(updatedProvider));
        
        // Actualizar el estado
        this.currentUserSubject.next(updatedProvider);

        resolve({
          success: true,
          message: 'Perfil de proveedor actualizado exitosamente',
          user: updatedProvider
        });
      }, 1000);
    });
  }

  // Crear nuevo servicio
  createService(serviceData: Omit<Service, 'id' | 'createdAt'>): Promise<{ success: boolean; message: string; service?: Service }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: POST /api/providers/services
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Verificar que el usuario es proveedor
        // 3. Crear el servicio en la base de datos
        // 4. Retornar el servicio creado

        const currentUser = this.currentUserSubject.value as Provider;
        if (!currentUser || currentUser.role !== 'provider') {
          resolve({
            success: false,
            message: 'Usuario no autorizado'
          });
          return;
        }

        const newService: Service = {
          ...serviceData,
          id: 'serv-' + Date.now(),
          createdAt: new Date()
        };

        // Agregar el servicio al proveedor
        const updatedProvider: Provider = {
          ...currentUser,
          services: [...(currentUser.services || []), newService]
        };

        // Guardar datos actualizados
        localStorage.setItem('userData', JSON.stringify(updatedProvider));
        
        // Actualizar el estado
        this.currentUserSubject.next(updatedProvider);

        resolve({
          success: true,
          message: 'Servicio creado exitosamente',
          service: newService
        });
      }, 1000);
    });
  }

  // Actualizar servicio
  updateService(serviceId: string, serviceData: Partial<Service>): Promise<{ success: boolean; message: string; service?: Service }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: PUT /api/providers/services/:id
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Verificar que el usuario es proveedor
        // 3. Actualizar el servicio en la base de datos
        // 4. Retornar el servicio actualizado

        const currentUser = this.currentUserSubject.value as Provider;
        if (!currentUser || currentUser.role !== 'provider') {
          resolve({
            success: false,
            message: 'Usuario no autorizado'
          });
          return;
        }

        const services = currentUser.services || [];
        const serviceIndex = services.findIndex(s => s.id === serviceId);
        
        if (serviceIndex === -1) {
          resolve({
            success: false,
            message: 'Servicio no encontrado'
          });
          return;
        }

        const updatedService: Service = {
          ...services[serviceIndex],
          ...serviceData
        };

        services[serviceIndex] = updatedService;

        const updatedProvider: Provider = {
          ...currentUser,
          services: services
        };

        // Guardar datos actualizados
        localStorage.setItem('userData', JSON.stringify(updatedProvider));
        
        // Actualizar el estado
        this.currentUserSubject.next(updatedProvider);

        resolve({
          success: true,
          message: 'Servicio actualizado exitosamente',
          service: updatedService
        });
      }, 1000);
    });
  }

  // Eliminar servicio
  deleteService(serviceId: string): Promise<{ success: boolean; message: string }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: DELETE /api/providers/services/:id
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Verificar que el usuario es proveedor
        // 3. Eliminar el servicio de la base de datos
        // 4. Retornar confirmación

        const currentUser = this.currentUserSubject.value as Provider;
        if (!currentUser || currentUser.role !== 'provider') {
          resolve({
            success: false,
            message: 'Usuario no autorizado'
          });
          return;
        }

        const services = currentUser.services || [];
        const filteredServices = services.filter(s => s.id !== serviceId);

        const updatedProvider: Provider = {
          ...currentUser,
          services: filteredServices
        };

        // Guardar datos actualizados
        localStorage.setItem('userData', JSON.stringify(updatedProvider));
        
        // Actualizar el estado
        this.currentUserSubject.next(updatedProvider);

        resolve({
          success: true,
          message: 'Servicio eliminado exitosamente'
        });
      }, 1000);
    });
  }

  // Cambiar contraseña
  changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: PUT /api/users/change-password
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Verificar que la contraseña actual sea correcta
        // 3. Hashear la nueva contraseña
        // 4. Actualizar la contraseña en la base de datos
        // 5. Retornar confirmación

        // Simular validación de contraseña actual
        if (currentPassword === '123' || currentPassword === 'password') {
          resolve({
            success: true,
            message: 'Contraseña cambiada exitosamente'
          });
        } else {
          resolve({
            success: false,
            message: 'La contraseña actual es incorrecta'
          });
        }
      }, 1000);
    });
  }

  // Obtener historial de pedidos
  getOrderHistory(): Promise<{ success: boolean; orders: Order[]; message?: string }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: GET /api/users/orders
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Obtener todos los pedidos del usuario desde la base de datos
        // 3. Retornar la lista de pedidos

        const mockOrders: Order[] = [
          {
            id: 'ORD-001',
            items: [
              {
                service: {
                  id: 'serv-001',
                  name: 'Decoración de cumpleaños',
                  description: 'Decoración completa para cumpleaños',
                  price: 50000,
                  duration: '4 horas',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=Decoracion',
                  category: 'Decoración',
                  isActive: true,
                  createdAt: new Date('2024-01-15')
                },
                quantity: 1
              },
              {
                service: {
                  id: 'serv-002',
                  name: 'Torta personalizada',
                  description: 'Torta de cumpleaños personalizada',
                  price: 25000,
                  duration: '1 día',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=Torta',
                  category: 'Catering',
                  isActive: true,
                  createdAt: new Date('2024-01-15')
                },
                quantity: 1
              }
            ],
            total: 75000,
            user: {
              id: 1,
              name: 'Usuario Demo',
              email: 'demo@example.com',
              role: 'user',
              phone: '+56 9 8765 4321',
              address: 'Av. Las Condes 5678, Santiago'
            },
            paymentMethod: 'credit_card',
            status: 'completed',
            createdAt: new Date('2024-01-15')
          },
          {
            id: 'ORD-002',
            items: [
              {
                service: {
                  id: 'serv-003',
                  name: 'Servicio de DJ',
                  description: 'DJ profesional para eventos',
                  price: 80000,
                  duration: '4 horas',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=DJ',
                  category: 'Música',
                  isActive: true,
                  createdAt: new Date('2024-01-20')
                },
                quantity: 1
              },
              {
                service: {
                  id: 'serv-004',
                  name: 'Iluminación especial',
                  description: 'Sistema de iluminación profesional',
                  price: 30000,
                  duration: '4 horas',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=Iluminacion',
                  category: 'Equipamiento',
                  isActive: true,
                  createdAt: new Date('2024-01-20')
                },
                quantity: 1
              }
            ],
            total: 110000,
            user: {
              id: 2,
              name: 'Usuario Personal',
              email: 'personal@example.com',
              role: 'user',
              phone: '+56 9 1234 5678',
              address: 'Av. Providencia 1234, Santiago'
            },
            paymentMethod: 'debit_card',
            status: 'pending',
            createdAt: new Date('2024-01-20')
          },
          {
            id: 'ORD-003',
            items: [
              {
                service: {
                  id: 'serv-005',
                  name: 'Catering para 50 personas',
                  description: 'Servicio de catering completo',
                  price: 200000,
                  duration: '6 horas',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=Catering',
                  category: 'Catering',
                  isActive: true,
                  createdAt: new Date('2024-01-10')
                },
                quantity: 1
              }
            ],
            total: 200000,
            user: {
              id: 3,
              name: 'Cliente Empresarial',
              email: 'empresa@example.com',
              role: 'user',
              phone: '+56 9 5555 9999',
              address: 'Av. Apoquindo 9999, Las Condes'
            },
            paymentMethod: 'bank_transfer',
            status: 'cancelled',
            createdAt: new Date('2024-01-10')
          }
        ];

        resolve({
          success: true,
          orders: mockOrders
        });
      }, 1000);
    });
  }

  // Obtener pedidos del proveedor
  getProviderOrders(): Promise<{ success: boolean; orders: Order[]; message?: string }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: GET /api/providers/orders
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Verificar que el usuario es proveedor
        // 3. Obtener todos los pedidos del proveedor desde la base de datos
        // 4. Retornar la lista de pedidos

        const mockOrders: Order[] = [
          {
            id: 'ORD-001',
            items: [
              {
                service: {
                  id: 'serv-001',
                  name: 'Animador Profesional',
                  description: 'Show de 2 horas con juegos, magia y payasito',
                  price: 65000,
                  duration: '2 horas',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=Animador',
                  category: 'Entretenimiento',
                  isActive: true,
                  createdAt: new Date('2024-01-15')
                },
                quantity: 1
              }
            ],
            total: 65000,
            user: {
              id: 1,
              name: 'María González',
              email: 'maria@example.com',
              role: 'user',
              phone: '+56 9 1111 2222',
              address: 'Av. Vitacura 1234, Las Condes'
            },
            paymentMethod: 'credit_card',
            status: 'completed',
            createdAt: new Date('2024-01-15')
          },
          {
            id: 'ORD-002',
            items: [
              {
                service: {
                  id: 'serv-002',
                  name: 'Equipo de Sonido',
                  description: 'Parlantes, micrófono y música para toda la fiesta',
                  price: 35000,
                  duration: '4 horas',
                  image: 'https://via.placeholder.com/300/ff6b35/ffffff?text=Sonido',
                  category: 'Equipamiento',
                  isActive: true,
                  createdAt: new Date('2024-01-20')
                },
                quantity: 1
              }
            ],
            total: 35000,
            user: {
              id: 2,
              name: 'Carlos Rodríguez',
              email: 'carlos@example.com',
              role: 'user',
              phone: '+56 9 3333 4444',
              address: 'Av. Providencia 5678, Providencia'
            },
            paymentMethod: 'debit_card',
            status: 'pending',
            createdAt: new Date('2024-01-20')
          }
        ];

        resolve({
          success: true,
          orders: mockOrders
        });
      }, 1000);
    });
  }

  // Eliminar cuenta
  deleteAccount(password: string): Promise<{ success: boolean; message: string }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: DELETE /api/users/account
        // En el backend, esto debería:
        // 1. Validar el token de autenticación
        // 2. Verificar que la contraseña sea correcta
        // 3. Eliminar el usuario de la base de datos
        // 4. Invalidar todos los tokens del usuario
        // 5. Retornar confirmación

        // Simular validación de contraseña
        if (password === '123' || password === 'password') {
          // Limpiar datos de autenticación
          this.clearAuth();
          
          resolve({
            success: true,
            message: 'Cuenta eliminada exitosamente'
          });
        } else {
          resolve({
            success: false,
            message: 'La contraseña es incorrecta'
          });
        }
      }, 1000);
    });
  }

  // Login con Google
  loginWithGoogle(): Promise<{ success: boolean; message: string; user?: User }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: POST /api/auth/google
        // En el backend, esto debería:
        // 1. Integrar con Google OAuth
        // 2. Validar el token de Google
        // 3. Crear o actualizar usuario en la base de datos
        // 4. Generar un JWT token
        // 5. Retornar el token y datos del usuario

        const mockToken = 'mock-google-token-' + Date.now();
        const mockUser: User = {
          id: Date.now(),
          name: 'Usuario Google',
          email: 'usuario@gmail.com',
          role: 'user',
          avatar: 'https://via.placeholder.com/150/4285f4/ffffff?text=G',
          createdAt: new Date()
        };

        // Guardar token y datos del usuario
        localStorage.setItem('authToken', mockToken);
        localStorage.setItem('userData', JSON.stringify(mockUser));
        
        // Actualizar el estado
        this.currentUserSubject.next(mockUser);

        resolve({
          success: true,
          message: '¡Inicio de sesión con Google exitoso!',
          user: mockUser
        });
      }, 1000);
    });
  }

  // Login con Facebook
  loginWithFacebook(): Promise<{ success: boolean; message: string; user?: User }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: POST /api/auth/facebook
        // En el backend, esto debería:
        // 1. Integrar con Facebook OAuth
        // 2. Validar el token de Facebook
        // 3. Crear o actualizar usuario en la base de datos
        // 4. Generar un JWT token
        // 5. Retornar el token y datos del usuario

        const mockToken = 'mock-facebook-token-' + Date.now();
        const mockUser: User = {
          id: Date.now(),
          name: 'Usuario Facebook',
          email: 'usuario@facebook.com',
          role: 'user',
          avatar: 'https://via.placeholder.com/150/1877f2/ffffff?text=F',
          createdAt: new Date()
        };

        // Guardar token y datos del usuario
        localStorage.setItem('authToken', mockToken);
        localStorage.setItem('userData', JSON.stringify(mockUser));
        
        // Actualizar el estado
        this.currentUserSubject.next(mockUser);

        resolve({
          success: true,
          message: '¡Inicio de sesión con Facebook exitoso!',
          user: mockUser
        });
      }, 1000);
    });
  }

  // Recuperar contraseña
  forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    return new Promise((resolve) => {
      // Simular llamada a API
      setTimeout(() => {
        // ENDPOINT: POST /api/auth/forgot-password
        // En el backend, esto debería:
        // 1. Validar que el email existe en la base de datos
        // 2. Generar un token de recuperación
        // 3. Enviar email con link de recuperación
        // 4. Retornar confirmación

        resolve({
          success: true,
          message: 'Se ha enviado un email con instrucciones para recuperar tu contraseña'
        });
      }, 1000);
    });
  }

  // Logout
  logout(): void {
    // ENDPOINT: POST /api/auth/logout
    // En el backend, esto debería:
    // 1. Invalidar el token actual
    // 2. Limpiar la sesión del servidor

    this.clearAuth();
  }

  // Limpiar datos de autenticación
  private clearAuth(): void {
    localStorage.removeItem(environment.auth.tokenKey);
    localStorage.removeItem(environment.auth.userKey);
    localStorage.removeItem(environment.auth.refreshTokenKey);
    localStorage.removeItem(environment.auth.tokenExpiryKey);
    this.currentUserSubject.next(null);
  }

  // Verificar si el token es válido
  isTokenValid(): boolean {
    const token = this.getToken();
    if (!token) return false;

    // En el backend, esto debería:
    // 1. Verificar que el token no haya expirado
    // 2. Verificar que el token sea válido en la base de datos
    // 3. Retornar true/false según corresponda

    // Por ahora, simplemente verificamos que existe
    return true;
  }

  // Renovar token
  refreshToken(): Promise<boolean> {
    return new Promise((resolve) => {
      // ENDPOINT: POST /api/auth/refresh
      // En el backend, esto debería:
      // 1. Verificar el refresh token
      // 2. Generar un nuevo access token
      // 3. Retornar el nuevo token

      setTimeout(() => {
        const newToken = 'mock-refreshed-token-' + Date.now();
        localStorage.setItem('authToken', newToken);
        resolve(true);
      }, 500);
    });
  }
}
