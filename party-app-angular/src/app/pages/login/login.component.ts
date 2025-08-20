import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginData = {
    email: '',
    password: ''
  };

  isRegistering = false;
  registerData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user' as 'user' | 'provider',
    businessName: '',
    description: '',
    category: '',
    phone: '',
    address: ''
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  // Categorías disponibles para proveedores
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
    // Verificar si ya está autenticado
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/']);
    }
  }

  // Cambiar entre login y registro
  toggleMode() {
    this.isRegistering = !this.isRegistering;
    this.errorMessage = '';
    this.successMessage = '';
    // Resetear datos del formulario
    this.registerData = {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'user',
      businessName: '',
      description: '',
      category: '',
      phone: '',
      address: ''
    };
  }

  // Cambiar rol de registro
  changeRole(role: 'user' | 'provider') {
    this.registerData.role = role;
    this.errorMessage = '';
    this.successMessage = '';
  }

  // Login
  async onLogin() {
    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.login(this.loginData.email, this.loginData.password);
      
      if (result.success) {
        this.successMessage = result.message;
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al iniciar sesión. Intenta de nuevo.';
    } finally {
      this.isLoading = false;
    }
  }

  // Registro
  async onRegister() {
    if (!this.registerData.name || !this.registerData.email || !this.registerData.password || !this.registerData.confirmPassword) {
      this.errorMessage = 'Por favor completa todos los campos obligatorios';
      return;
    }

    if (this.registerData.password !== this.registerData.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden';
      return;
    }

    if (this.registerData.password.length < 6) {
      this.errorMessage = 'La contraseña debe tener al menos 6 caracteres';
      return;
    }

    // Validaciones específicas para proveedores
    if (this.registerData.role === 'provider') {
      if (!this.registerData.businessName || !this.registerData.description || !this.registerData.category) {
        this.errorMessage = 'Por favor completa todos los campos del negocio';
        return;
      }
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const businessData = this.registerData.role === 'provider' ? {
        businessName: this.registerData.businessName,
        description: this.registerData.description,
        category: this.registerData.category,
        phone: this.registerData.phone,
        address: this.registerData.address
      } : undefined;

      const result = await this.authService.register(
        this.registerData.name,
        this.registerData.email,
        this.registerData.password,
        this.registerData.role,
        businessData
      );
      
      if (result.success) {
        this.successMessage = result.message;
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1500);
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al crear la cuenta. Intenta de nuevo.';
    } finally {
      this.isLoading = false;
    }
  }

  // Login con Google
  async loginWithGoogle() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.loginWithGoogle();
      
      if (result.success) {
        this.successMessage = result.message;
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al iniciar sesión con Google. Intenta de nuevo.';
    } finally {
      this.isLoading = false;
    }
  }

  // Login con Facebook
  async loginWithFacebook() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.loginWithFacebook();
      
      if (result.success) {
        this.successMessage = result.message;
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al iniciar sesión con Facebook. Intenta de nuevo.';
    } finally {
      this.isLoading = false;
    }
  }

  // Recuperar contraseña
  async forgotPassword() {
    if (!this.loginData.email) {
      this.errorMessage = 'Por favor ingresa tu email para recuperar la contraseña';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const result = await this.authService.forgotPassword(this.loginData.email);
      
      if (result.success) {
        this.successMessage = result.message;
      } else {
        this.errorMessage = result.message;
      }
    } catch (error) {
      this.errorMessage = 'Error al enviar el email de recuperación. Intenta de nuevo.';
    } finally {
      this.isLoading = false;
    }
  }
}
