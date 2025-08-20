import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';

import { ProviderProfileComponent } from './provider-profile.component';
import { AuthService, Provider, Service, Order } from '../../services/auth.service';

describe('ProviderProfileComponent', () => {
  let component: ProviderProfileComponent;
  let fixture: ComponentFixture<ProviderProfileComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockAuthService: jasmine.SpyObj<AuthService>;

  const mockProvider: Provider = {
    id: 1,
    name: 'Test Provider',
    email: 'provider@test.com',
    role: 'provider',
    businessName: 'Test Business',
    description: 'Test description',
    category: 'Entretenimiento',
    phone: '+1234567890',
    address: 'Test Address',
    avatar: 'test-avatar.jpg',
    createdAt: new Date(),
    rating: 4.5,
    reviewCount: 10,
    isVerified: true,
    services: [
      {
        id: '1',
        name: 'Test Service',
        description: 'Test service description',
        price: 50000,
        duration: '4 hours',
        image: 'test-image.jpg',
        category: 'Entretenimiento',
        isActive: true,
        createdAt: new Date()
      }
    ]
  };

  const mockOrders: Order[] = [
    {
      id: '1',
      items: [
        {
          service: {
            id: '1',
            name: 'Test Service',
            description: 'Test service description',
            price: 50000,
            duration: '4 hours',
            image: 'test-image.jpg',
            category: 'Entretenimiento',
            isActive: true,
            createdAt: new Date()
          },
          quantity: 1
        }
      ],
      total: 50000,
      user: {
        id: 1,
        name: 'Test User',
        email: 'user@test.com',
        role: 'user'
      },
      paymentMethod: 'credit_card',
      status: 'pending',
      createdAt: new Date()
    }
  ];

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockAuthService = jasmine.createSpyObj('AuthService', [
      'getCurrentUser',
      'getProviderOrders',
      'updateProviderProfile',
      'createService',
      'updateService',
      'deleteService',
      'changePassword',
      'deleteAccount',
      'logout'
    ]);

    await TestBed.configureTestingModule({
      imports: [ProviderProfileComponent],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: AuthService, useValue: mockAuthService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProviderProfileComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load provider data on init', () => {
    mockAuthService.getCurrentUser.and.returnValue(mockProvider);
    mockAuthService.getProviderOrders.and.returnValue(Promise.resolve({
      success: true,
      orders: mockOrders
    }));

    component.ngOnInit();

    expect(component.currentProvider).toEqual(mockProvider);
    expect(component.profileData.name).toBe(mockProvider.name);
    expect(component.profileData.email).toBe(mockProvider.email);
    expect(component.profileData.businessName).toBe(mockProvider.businessName);
  });

  it('should redirect to login if user is not a provider', () => {
    const mockUser = { ...mockProvider, role: 'user' };
    mockAuthService.getCurrentUser.and.returnValue(mockUser);

    component.loadProviderData();

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should redirect to login if no user is logged in', () => {
    mockAuthService.getCurrentUser.and.returnValue(null);

    component.loadProviderData();

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should load provider orders', async () => {
    mockAuthService.getProviderOrders.and.returnValue(Promise.resolve({
      success: true,
      orders: mockOrders
    }));

    await component.loadProviderOrders();

    expect(component.orders).toEqual(mockOrders);
    expect(component.isLoadingOrders).toBeFalse();
  });

  it('should handle error when loading orders', async () => {
    mockAuthService.getProviderOrders.and.returnValue(Promise.resolve({
      success: false,
      orders: [],
      message: 'Error loading orders'
    }));

    await component.loadProviderOrders();

    expect(component.errorMessage).toBe('Error loading orders');
    expect(component.isLoadingOrders).toBeFalse();
  });

  it('should set active section', () => {
    component.setActiveSection('services');

    expect(component.activeSection).toBe('services');
    expect(component.errorMessage).toBe('');
    expect(component.successMessage).toBe('');
  });

  it('should clear messages', () => {
    component.errorMessage = 'Test error';
    component.successMessage = 'Test success';

    component.clearMessages();

    expect(component.errorMessage).toBe('');
    expect(component.successMessage).toBe('');
  });

  it('should update profile successfully', async () => {
    mockAuthService.updateProviderProfile.and.returnValue(Promise.resolve({
      success: true,
      message: 'Profile updated successfully',
      user: mockProvider
    }));

    component.profileData = {
      name: 'Updated Name',
      email: 'updated@test.com',
      phone: '+1234567890',
      address: 'Updated Address',
      businessName: 'Updated Business',
      description: 'Updated description',
      category: 'Catering'
    };

    await component.updateProfile();

    expect(mockAuthService.updateProviderProfile).toHaveBeenCalledWith({
      name: 'Updated Name',
      email: 'updated@test.com',
      phone: '+1234567890',
      address: 'Updated Address',
      businessName: 'Updated Business',
      description: 'Updated description',
      category: 'Catering'
    });
    expect(component.successMessage).toBe('Profile updated successfully');
    expect(component.isLoading).toBeFalse();
  });

  it('should show error when profile update fails', async () => {
    mockAuthService.updateProviderProfile.and.returnValue(Promise.resolve({
      success: false,
      message: 'Update failed'
    }));

    component.profileData = {
      name: 'Test',
      email: 'test@test.com',
      phone: '',
      address: '',
      businessName: 'Test Business',
      description: 'Test description',
      category: 'Entretenimiento'
    };

    await component.updateProfile();

    expect(component.errorMessage).toBe('Update failed');
    expect(component.isLoading).toBeFalse();
  });

  it('should validate required fields for profile update', async () => {
    component.profileData = {
      name: '',
      email: '',
      phone: '',
      address: '',
      businessName: '',
      description: '',
      category: ''
    };

    await component.updateProfile();

    expect(component.errorMessage).toBe('Por favor completa todos los campos obligatorios');
    expect(mockAuthService.updateProviderProfile).not.toHaveBeenCalled();
  });

  it('should create service successfully', async () => {
    const mockService: Service = {
      id: '2',
      name: 'New Service',
      description: 'New service description',
      price: 75000,
      duration: '6 hours',
      image: 'new-image.jpg',
      category: 'Fotografía',
      isActive: true,
      createdAt: new Date()
    };

    mockAuthService.createService.and.returnValue(Promise.resolve({
      success: true,
      message: 'Service created successfully',
      service: mockService
    }));

    component.serviceData = {
      name: 'New Service',
      description: 'New service description',
      price: 75000,
      duration: '6 hours',
      image: 'new-image.jpg',
      category: 'Fotografía',
      isActive: true
    };

    await component.createService();

    expect(mockAuthService.createService).toHaveBeenCalledWith({
      name: 'New Service',
      description: 'New service description',
      price: 75000,
      duration: '6 hours',
      image: 'new-image.jpg',
      category: 'Fotografía',
      isActive: true
    });
    expect(component.successMessage).toBe('Service created successfully');
    expect(component.isCreatingService).toBeFalse();
  });

  it('should validate required fields for service creation', async () => {
    component.serviceData = {
      name: '',
      description: '',
      price: 0,
      duration: '',
      image: '',
      category: '',
      isActive: true
    };

    await component.createService();

    expect(component.errorMessage).toBe('Por favor completa todos los campos obligatorios');
    expect(mockAuthService.createService).not.toHaveBeenCalled();
  });

  it('should validate price for service creation', async () => {
    component.serviceData = {
      name: 'Test Service',
      description: 'Test description',
      price: -100,
      duration: '4 hours',
      image: '',
      category: 'Entretenimiento',
      isActive: true
    };

    await component.createService();

    expect(component.errorMessage).toBe('El precio debe ser mayor a 0');
    expect(mockAuthService.createService).not.toHaveBeenCalled();
  });

  it('should edit service', () => {
    const service = mockProvider.services![0];
    
    component.editService(service);

    expect(component.editingService).toEqual(service);
    expect(component.serviceData.name).toBe(service.name);
    expect(component.serviceData.description).toBe(service.description);
    expect(component.serviceData.price).toBe(service.price);
    expect(component.isEditingService).toBeTrue();
    expect(component.activeSection).toBe('services');
  });

  it('should update service successfully', async () => {
    const service = mockProvider.services![0];
    component.editingService = service;

    mockAuthService.updateService.and.returnValue(Promise.resolve({
      success: true,
      message: 'Service updated successfully',
      service: service
    }));

    component.serviceData = {
      name: 'Updated Service',
      description: 'Updated description',
      price: 60000,
      duration: '5 hours',
      image: 'updated-image.jpg',
      category: 'Música',
      isActive: true
    };

    await component.updateService();

    expect(mockAuthService.updateService).toHaveBeenCalledWith(service.id, {
      name: 'Updated Service',
      description: 'Updated description',
      price: 60000,
      duration: '5 hours',
      image: 'updated-image.jpg',
      category: 'Música',
      isActive: true
    });
    expect(component.successMessage).toBe('Service updated successfully');
    expect(component.isCreatingService).toBeFalse();
  });

  it('should cancel edit service', () => {
    component.editingService = mockProvider.services![0];
    component.isEditingService = true;
    component.serviceData.name = 'Test';

    component.cancelEditService();

    expect(component.editingService).toBeNull();
    expect(component.isEditingService).toBeFalse();
    expect(component.serviceData.name).toBe('');
  });

  it('should delete service successfully', async () => {
    mockAuthService.deleteService.and.returnValue(Promise.resolve({
      success: true,
      message: 'Service deleted successfully'
    }));

    spyOn(window, 'confirm').and.returnValue(true);

    await component.deleteService('1');

    expect(mockAuthService.deleteService).toHaveBeenCalledWith('1');
    expect(component.successMessage).toBe('Service deleted successfully');
    expect(component.isLoading).toBeFalse();
  });

  it('should not delete service if user cancels', async () => {
    spyOn(window, 'confirm').and.returnValue(false);

    await component.deleteService('1');

    expect(mockAuthService.deleteService).not.toHaveBeenCalled();
  });

  it('should reset service form', () => {
    component.serviceData = {
      name: 'Test',
      description: 'Test',
      price: 1000,
      duration: '1 hour',
      image: 'test.jpg',
      category: 'Test',
      isActive: false
    };

    component.resetServiceForm();

    expect(component.serviceData.name).toBe('');
    expect(component.serviceData.description).toBe('');
    expect(component.serviceData.price).toBe(0);
    expect(component.serviceData.duration).toBe('');
    expect(component.serviceData.image).toBe('');
    expect(component.serviceData.category).toBe('');
    expect(component.serviceData.isActive).toBeTrue();
  });

  it('should change password successfully', async () => {
    mockAuthService.changePassword.and.returnValue(Promise.resolve({
      success: true,
      message: 'Password changed successfully'
    }));

    component.passwordData = {
      currentPassword: 'oldpass',
      newPassword: 'newpass',
      confirmPassword: 'newpass'
    };

    await component.changePassword();

    expect(mockAuthService.changePassword).toHaveBeenCalledWith('oldpass', 'newpass');
    expect(component.successMessage).toBe('Password changed successfully');
    expect(component.passwordData.currentPassword).toBe('');
    expect(component.passwordData.newPassword).toBe('');
    expect(component.passwordData.confirmPassword).toBe('');
    expect(component.isLoading).toBeFalse();
  });

  it('should validate password fields', async () => {
    component.passwordData = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    };

    await component.changePassword();

    expect(component.errorMessage).toBe('Por favor completa todos los campos');
    expect(mockAuthService.changePassword).not.toHaveBeenCalled();
  });

  it('should validate password confirmation', async () => {
    component.passwordData = {
      currentPassword: 'oldpass',
      newPassword: 'newpass',
      confirmPassword: 'different'
    };

    await component.changePassword();

    expect(component.errorMessage).toBe('Las contraseñas no coinciden');
    expect(mockAuthService.changePassword).not.toHaveBeenCalled();
  });

  it('should validate password length', async () => {
    component.passwordData = {
      currentPassword: 'oldpass',
      newPassword: '123',
      confirmPassword: '123'
    };

    await component.changePassword();

    expect(component.errorMessage).toBe('La nueva contraseña debe tener al menos 6 caracteres');
    expect(mockAuthService.changePassword).not.toHaveBeenCalled();
  });

  it('should delete account successfully', async () => {
    mockAuthService.deleteAccount.and.returnValue(Promise.resolve({
      success: true,
      message: 'Account deleted successfully'
    }));

    component.deleteData = {
      password: 'testpass',
      confirmDelete: true
    };

    await component.deleteAccount();

    expect(mockAuthService.deleteAccount).toHaveBeenCalledWith('testpass');
    expect(component.successMessage).toBe('Account deleted successfully');
    expect(component.isLoading).toBeFalse();
  });

  it('should validate delete account fields', async () => {
    component.deleteData = {
      password: '',
      confirmDelete: false
    };

    await component.deleteAccount();

    expect(component.errorMessage).toBe('Por favor ingresa tu contraseña');
    expect(mockAuthService.deleteAccount).not.toHaveBeenCalled();
  });

  it('should validate delete confirmation', async () => {
    component.deleteData = {
      password: 'testpass',
      confirmDelete: false
    };

    await component.deleteAccount();

    expect(component.errorMessage).toBe('Debes confirmar que deseas eliminar tu cuenta');
    expect(mockAuthService.deleteAccount).not.toHaveBeenCalled();
  });

  it('should format date correctly', () => {
    const date = new Date('2023-01-15');
    const formatted = component.formatDate(date);
    
    expect(formatted).toContain('15');
    expect(formatted).toContain('2023');
  });

  it('should format price correctly', () => {
    const price = 50000;
    const formatted = component.formatPrice(price);
    
    expect(formatted).toContain('$50.000');
  });

  it('should get order status correctly', () => {
    const completed = component.getOrderStatus('completed');
    const pending = component.getOrderStatus('pending');
    const cancelled = component.getOrderStatus('cancelled');
    const unknown = component.getOrderStatus('unknown');

    expect(completed.text).toBe('Completado');
    expect(completed.class).toBe('status-completed');
    expect(pending.text).toBe('Pendiente');
    expect(pending.class).toBe('status-pending');
    expect(cancelled.text).toBe('Cancelado');
    expect(cancelled.class).toBe('status-cancelled');
    expect(unknown.text).toBe('Desconocido');
    expect(unknown.class).toBe('status-unknown');
  });

  it('should navigate to home', () => {
    component.navigateToHome();

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/']);
  });

  it('should logout', () => {
    component.logout();

    expect(mockAuthService.logout).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/']);
  });
});
