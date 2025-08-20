import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User, Order } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  currentUser: User | null = null;
  orders: Order[] = [];
  
  // Estados de las secciones
  activeSection: 'profile' | 'password' | 'orders' | 'delete' = 'profile';
  
  // Datos del formulario de perfil
  profileData = {
    name: '',
    email: '',
    phone: '',
    address: ''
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
  
  // Mensajes
  errorMessage = '';
  successMessage = '';
  
  // Formateo de precios
  priceFormatter = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  });

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadUserData();
    this.loadOrderHistory();
  }

  loadUserData() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    // Cargar datos en el formulario
    this.profileData = {
      name: this.currentUser.name,
      email: this.currentUser.email,
      phone: this.currentUser.phone || '',
      address: this.currentUser.address || ''
    };
  }

  async loadOrderHistory() {
    this.isLoadingOrders = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.getOrderHistory();
      if (result.success) {
        this.orders = result.orders;
      } else {
        this.errorMessage = result.message || 'Error al cargar el historial de pedidos';
      }
    } catch (error) {
      this.errorMessage = 'Error al cargar el historial de pedidos';
    } finally {
      this.isLoadingOrders = false;
    }
  }

  // Cambiar sección activa
  setActiveSection(section: 'profile' | 'password' | 'orders' | 'delete') {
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
    if (!this.profileData.name || !this.profileData.email) {
      this.errorMessage = 'Por favor completa los campos obligatorios';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.updateProfile({
        name: this.profileData.name,
        email: this.profileData.email,
        phone: this.profileData.phone,
        address: this.profileData.address
      });

      if (result.success) {
        this.successMessage = result.message;
        this.currentUser = result.user || null;
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al actualizar el perfil';
    } finally {
      this.isLoading = false;
    }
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
