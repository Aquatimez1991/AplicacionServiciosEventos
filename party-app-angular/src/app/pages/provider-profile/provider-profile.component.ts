import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, Provider, Service, Order } from '../../services/auth.service';

@Component({
  selector: 'app-provider-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './provider-profile.component.html',
  styleUrls: ['./provider-profile.component.css']
})
export class ProviderProfileComponent implements OnInit {
  currentProvider: Provider | null = null;
  orders: Order[] = [];
  
  // Estados de las secciones
  activeSection: 'profile' | 'services' | 'orders' | 'password' | 'delete' = 'profile';
  
  // Datos del formulario de perfil
  profileData = {
    name: '',
    email: '',
    phone: '',
    address: '',
    businessName: '',
    description: '',
    category: ''
  };
  
  // Datos del formulario de servicio
  serviceData = {
    name: '',
    description: '',
    price: 0,
    duration: '',
    image: '',
    category: '',
    isActive: true
  };
  
  // Datos del formulario de cambio de contraseña
  passwordData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };
  
  // Datos para eliminar cuenta
  deleteData = {
    password: '',
    confirmDelete: false
  };
  
  // Estados de carga
  isLoading = false;
  isLoadingOrders = false;
  isCreatingService = false;
  isEditingService = false;
  
  // Servicio en edición
  editingService: Service | null = null;
  
  // Mensajes
  errorMessage = '';
  successMessage = '';
  
  // Formateo de precios
  priceFormatter = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  });

  // Categorías disponibles
  categories = [
    'Entretenimiento',
    'Catering',
    'Decoración',
    'Fotografía',
    'Música',
    'Equipamiento',
    'Transporte',
    'Otros'
  ];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadProviderData();
    this.loadProviderOrders();
  }

  loadProviderData() {
    const user = this.authService.getCurrentUser();
    if (!user || user.role !== 'provider') {
      this.router.navigate(['/login']);
      return;
    }

    this.currentProvider = user as Provider;

    // Cargar datos en el formulario
    this.profileData = {
      name: this.currentProvider.name,
      email: this.currentProvider.email,
      phone: this.currentProvider.phone || '',
      address: this.currentProvider.address || '',
      businessName: this.currentProvider.businessName || '',
      description: this.currentProvider.description || '',
      category: this.currentProvider.category || ''
    };
  }

  async loadProviderOrders() {
    this.isLoadingOrders = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.getProviderOrders();
      if (result.success) {
        this.orders = result.orders;
      } else {
        this.errorMessage = result.message || 'Error al cargar los pedidos';
      }
    } catch (error) {
      this.errorMessage = 'Error al cargar los pedidos';
    } finally {
      this.isLoadingOrders = false;
    }
  }

  // Cambiar sección activa
  setActiveSection(section: 'profile' | 'services' | 'orders' | 'password' | 'delete') {
    this.activeSection = section;
    this.clearMessages();
  }

  // Limpiar mensajes
  clearMessages() {
    this.errorMessage = '';
    this.successMessage = '';
  }

  // Actualizar perfil
  async updateProfile() {
    if (!this.profileData.name || !this.profileData.email || !this.profileData.businessName || !this.profileData.description || !this.profileData.category) {
      this.errorMessage = 'Por favor completa todos los campos obligatorios';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.updateProviderProfile({
        name: this.profileData.name,
        email: this.profileData.email,
        phone: this.profileData.phone,
        address: this.profileData.address,
        businessName: this.profileData.businessName,
        description: this.profileData.description,
        category: this.profileData.category
      });

      if (result.success) {
        this.successMessage = result.message;
        this.currentProvider = result.user || null;
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al actualizar el perfil';
    } finally {
      this.isLoading = false;
    }
  }

  // Crear nuevo servicio
  async createService() {
    if (!this.serviceData.name || !this.serviceData.description || !this.serviceData.price || !this.serviceData.duration || !this.serviceData.category) {
      this.errorMessage = 'Por favor completa todos los campos obligatorios';
      return;
    }

    if (this.serviceData.price <= 0) {
      this.errorMessage = 'El precio debe ser mayor a 0';
      return;
    }

    this.isCreatingService = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.createService({
        name: this.serviceData.name,
        description: this.serviceData.description,
        price: this.serviceData.price,
        duration: this.serviceData.duration,
        image: this.serviceData.image || `https://via.placeholder.com/300/ff6b35/ffffff?text=${this.serviceData.name.charAt(0).toUpperCase()}`,
        category: this.serviceData.category,
        isActive: this.serviceData.isActive
      });

      if (result.success) {
        this.successMessage = result.message;
        this.currentProvider = this.authService.getCurrentUser() as Provider;
        this.resetServiceForm();
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al crear el servicio';
    } finally {
      this.isCreatingService = false;
    }
  }

  // Editar servicio
  editService(service: Service) {
    this.editingService = service;
    this.serviceData = {
      name: service.name,
      description: service.description,
      price: service.price,
      duration: service.duration,
      image: service.image,
      category: service.category,
      isActive: service.isActive
    };
    this.isEditingService = true;
    this.setActiveSection('services');
  }

  // Actualizar servicio
  async updateService() {
    if (!this.editingService) return;

    if (!this.serviceData.name || !this.serviceData.description || !this.serviceData.price || !this.serviceData.duration || !this.serviceData.category) {
      this.errorMessage = 'Por favor completa todos los campos obligatorios';
      return;
    }

    if (this.serviceData.price <= 0) {
      this.errorMessage = 'El precio debe ser mayor a 0';
      return;
    }

    this.isCreatingService = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.updateService(this.editingService.id, {
        name: this.serviceData.name,
        description: this.serviceData.description,
        price: this.serviceData.price,
        duration: this.serviceData.duration,
        image: this.serviceData.image,
        category: this.serviceData.category,
        isActive: this.serviceData.isActive
      });

      if (result.success) {
        this.successMessage = result.message;
        this.currentProvider = this.authService.getCurrentUser() as Provider;
        this.cancelEditService();
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al actualizar el servicio';
    } finally {
      this.isCreatingService = false;
    }
  }

  // Cancelar edición de servicio
  cancelEditService() {
    this.editingService = null;
    this.isEditingService = false;
    this.resetServiceForm();
  }

  // Eliminar servicio
  async deleteService(serviceId: string) {
    if (!confirm('¿Estás seguro de que quieres eliminar este servicio?')) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.deleteService(serviceId);

      if (result.success) {
        this.successMessage = result.message;
        this.currentProvider = this.authService.getCurrentUser() as Provider;
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al eliminar el servicio';
    } finally {
      this.isLoading = false;
    }
  }

  // Resetear formulario de servicio
  resetServiceForm() {
    this.serviceData = {
      name: '',
      description: '',
      price: 0,
      duration: '',
      image: '',
      category: '',
      isActive: true
    };
  }

  // Cambiar contraseña
  async changePassword() {
    if (!this.passwordData.currentPassword || !this.passwordData.newPassword || !this.passwordData.confirmPassword) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    if (this.passwordData.newPassword !== this.passwordData.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden';
      return;
    }

    if (this.passwordData.newPassword.length < 6) {
      this.errorMessage = 'La nueva contraseña debe tener al menos 6 caracteres';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.changePassword(
        this.passwordData.currentPassword,
        this.passwordData.newPassword
      );

      if (result.success) {
        this.successMessage = result.message;
        // Limpiar formulario
        this.passwordData = {
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        };
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al cambiar la contraseña';
    } finally {
      this.isLoading = false;
    }
  }

  // Eliminar cuenta
  async deleteAccount() {
    if (!this.deleteData.password) {
      this.errorMessage = 'Por favor ingresa tu contraseña';
      return;
    }

    if (!this.deleteData.confirmDelete) {
      this.errorMessage = 'Debes confirmar que deseas eliminar tu cuenta';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.deleteAccount(this.deleteData.password);

      if (result.success) {
        this.successMessage = result.message;
        // Redirigir al home después de eliminar la cuenta
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 2000);
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al eliminar la cuenta';
    } finally {
      this.isLoading = false;
    }
  }

  // Formatear fecha
  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('es-CL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // Formatear precio
  formatPrice(price: number): string {
    return this.priceFormatter.format(price);
  }

  // Obtener estado del pedido
  getOrderStatus(status: string): { text: string; class: string } {
    switch (status) {
      case 'completed':
        return { text: 'Completado', class: 'status-completed' };
      case 'pending':
        return { text: 'Pendiente', class: 'status-pending' };
      case 'cancelled':
        return { text: 'Cancelado', class: 'status-cancelled' };
      default:
        return { text: 'Desconocido', class: 'status-unknown' };
    }
  }

  // Navegar al home
  navigateToHome() {
    this.router.navigate(['/']);
  }

  // Logout
  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
