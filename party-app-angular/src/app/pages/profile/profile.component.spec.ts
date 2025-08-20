import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ProfileComponent } from './profile.component';
import { AuthService } from '../../services/auth.service';

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;
  let router: jasmine.SpyObj<Router>;
  let authService: jasmine.SpyObj<AuthService>;

  const mockUser = {
    id: 1,
    name: 'Usuario Demo',
    email: 'demo@example.com',
    role: 'user',
    phone: '+56 9 8765 4321',
    address: 'Av. Las Condes 5678, Santiago',
    avatar: 'https://via.placeholder.com/150/ff6b35/ffffff?text=UD',
    createdAt: new Date('2024-01-01')
  };

  beforeEach(async () => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const authServiceSpy = jasmine.createSpyObj('AuthService', [
      'getCurrentUser',
      'updateProfile',
      'changePassword',
      'getOrderHistory',
      'deleteAccount',
      'logout'
    ]);

    await TestBed.configureTestingModule({
      imports: [ProfileComponent],
      providers: [
        { provide: Router, useValue: routerSpy },
        { provide: AuthService, useValue: authServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;

    // Mock getCurrentUser to return a user
    authService.getCurrentUser.and.returnValue(mockUser);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load user data on init', () => {
    component.ngOnInit();
    expect(component.currentUser).toEqual(mockUser);
    expect(component.profileData.name).toBe(mockUser.name);
    expect(component.profileData.email).toBe(mockUser.email);
  });

  it('should redirect to login if no user is authenticated', () => {
    authService.getCurrentUser.and.returnValue(null);
    component.ngOnInit();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should change active section', () => {
    expect(component.activeSection).toBe('profile');
    
    component.setActiveSection('password');
    expect(component.activeSection).toBe('password');
    
    component.setActiveSection('orders');
    expect(component.activeSection).toBe('orders');
    
    component.setActiveSection('delete');
    expect(component.activeSection).toBe('delete');
  });

  it('should clear messages when changing section', () => {
    component.errorMessage = 'Test error';
    component.successMessage = 'Test success';
    
    component.setActiveSection('password');
    
    expect(component.errorMessage).toBe('');
    expect(component.successMessage).toBe('');
  });

  it('should validate profile form fields', async () => {
    component.profileData.name = '';
    component.profileData.email = '';
    
    await component.updateProfile();
    
    expect(component.errorMessage).toBe('Por favor completa los campos obligatorios');
  });

  it('should update profile successfully', async () => {
    authService.updateProfile.and.returnValue(Promise.resolve({
      success: true,
      message: 'Perfil actualizado exitosamente',
      user: mockUser
    }));

    component.profileData.name = 'Nuevo Nombre';
    component.profileData.email = 'nuevo@email.com';
    
    await component.updateProfile();
    
    expect(authService.updateProfile).toHaveBeenCalledWith({
      name: 'Nuevo Nombre',
      email: 'nuevo@email.com',
      phone: mockUser.phone,
      address: mockUser.address
    });
    expect(component.successMessage).toBe('Perfil actualizado exitosamente');
  });

  it('should validate password change form fields', async () => {
    component.passwordData.currentPassword = '';
    component.passwordData.newPassword = '';
    component.passwordData.confirmPassword = '';
    
    await component.changePassword();
    
    expect(component.errorMessage).toBe('Por favor completa todos los campos');
  });

  it('should validate password confirmation', async () => {
    component.passwordData.currentPassword = 'oldpass';
    component.passwordData.newPassword = 'newpass';
    component.passwordData.confirmPassword = 'differentpass';
    
    await component.changePassword();
    
    expect(component.errorMessage).toBe('Las contraseñas no coinciden');
  });

  it('should validate password length', async () => {
    component.passwordData.currentPassword = 'oldpass';
    component.passwordData.newPassword = '123';
    component.passwordData.confirmPassword = '123';
    
    await component.changePassword();
    
    expect(component.errorMessage).toBe('La nueva contraseña debe tener al menos 6 caracteres');
  });

  it('should change password successfully', async () => {
    authService.changePassword.and.returnValue(Promise.resolve({
      success: true,
      message: 'Contraseña cambiada exitosamente'
    }));

    component.passwordData.currentPassword = 'oldpass';
    component.passwordData.newPassword = 'newpassword';
    component.passwordData.confirmPassword = 'newpassword';
    
    await component.changePassword();
    
    expect(authService.changePassword).toHaveBeenCalledWith('oldpass', 'newpassword');
    expect(component.successMessage).toBe('Contraseña cambiada exitosamente');
  });

  it('should load order history successfully', async () => {
    const mockOrders = [
      {
        id: 'ORD-001',
        items: [{ name: 'Test Item', price: 1000, quantity: 1 }],
        total: 1000,
        status: 'completed',
        createdAt: new Date(),
        providerName: 'Test Provider'
      }
    ];

    authService.getOrderHistory.and.returnValue(Promise.resolve({
      success: true,
      orders: mockOrders
    }));

    await component.loadOrderHistory();
    
    expect(component.orders).toEqual(mockOrders);
    expect(component.isLoadingOrders).toBeFalse();
  });

  it('should handle order history error', async () => {
    authService.getOrderHistory.and.returnValue(Promise.resolve({
      success: false,
      orders: [],
      message: 'Error loading orders'
    }));

    await component.loadOrderHistory();
    
    expect(component.errorMessage).toBe('Error loading orders');
    expect(component.isLoadingOrders).toBeFalse();
  });

  it('should validate delete account form fields', async () => {
    component.deleteData.password = '';
    component.deleteData.confirmDelete = false;
    
    await component.deleteAccount();
    
    expect(component.errorMessage).toBe('Por favor ingresa tu contraseña');
  });

  it('should validate delete confirmation', async () => {
    component.deleteData.password = 'password';
    component.deleteData.confirmDelete = false;
    
    await component.deleteAccount();
    
    expect(component.errorMessage).toBe('Debes confirmar que deseas eliminar tu cuenta');
  });

  it('should delete account successfully', async () => {
    authService.deleteAccount.and.returnValue(Promise.resolve({
      success: true,
      message: 'Cuenta eliminada exitosamente'
    }));

    component.deleteData.password = 'password';
    component.deleteData.confirmDelete = true;
    
    await component.deleteAccount();
    
    expect(authService.deleteAccount).toHaveBeenCalledWith('password');
    expect(component.successMessage).toBe('Cuenta eliminada exitosamente');
  });

  it('should format date correctly', () => {
    const testDate = new Date('2024-01-15');
    const formatted = component.formatDate(testDate);
    expect(formatted).toContain('15');
    expect(formatted).toContain('enero');
    expect(formatted).toContain('2024');
  });

  it('should format price correctly', () => {
    const formatted = component.formatPrice(50000);
    expect(formatted).toContain('$50.000');
  });

  it('should get order status correctly', () => {
    const completed = component.getOrderStatus('completed');
    expect(completed.text).toBe('Completado');
    expect(completed.class).toBe('status-completed');

    const pending = component.getOrderStatus('pending');
    expect(pending.text).toBe('Pendiente');
    expect(pending.class).toBe('status-pending');

    const cancelled = component.getOrderStatus('cancelled');
    expect(cancelled.text).toBe('Cancelado');
    expect(cancelled.class).toBe('status-cancelled');
  });

  it('should navigate to home', () => {
    component.navigateToHome();
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });

  it('should logout and navigate to home', () => {
    component.logout();
    expect(authService.logout).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });
});
