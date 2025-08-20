import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start in login mode', () => {
    expect(component.isRegistering).toBeFalse();
  });

  it('should toggle between login and register modes', () => {
    expect(component.isRegistering).toBeFalse();
    
    component.toggleMode();
    expect(component.isRegistering).toBeTrue();
    
    component.toggleMode();
    expect(component.isRegistering).toBeFalse();
  });

  it('should clear messages when toggling mode', () => {
    component.errorMessage = 'Test error';
    component.successMessage = 'Test success';
    
    component.toggleMode();
    
    expect(component.errorMessage).toBe('');
    expect(component.successMessage).toBe('');
  });

  it('should validate login form fields', () => {
    component.loginData.email = '';
    component.loginData.password = '';
    
    component.onLogin();
    
    expect(component.errorMessage).toBe('Por favor completa todos los campos');
  });

  it('should validate register form fields', () => {
    component.isRegistering = true;
    component.registerData.name = '';
    component.registerData.email = '';
    component.registerData.password = '';
    component.registerData.confirmPassword = '';
    
    component.onRegister();
    
    expect(component.errorMessage).toBe('Por favor completa todos los campos');
  });

  it('should validate password confirmation', () => {
    component.isRegistering = true;
    component.registerData.name = 'Test User';
    component.registerData.email = 'test@example.com';
    component.registerData.password = 'password123';
    component.registerData.confirmPassword = 'password456';
    
    component.onRegister();
    
    expect(component.errorMessage).toBe('Las contraseñas no coinciden');
  });

  it('should validate password length', () => {
    component.isRegistering = true;
    component.registerData.name = 'Test User';
    component.registerData.email = 'test@example.com';
    component.registerData.password = '123';
    component.registerData.confirmPassword = '123';
    
    component.onRegister();
    
    expect(component.errorMessage).toBe('La contraseña debe tener al menos 6 caracteres');
  });

  it('should validate forgot password email', () => {
    component.loginData.email = '';
    
    component.forgotPassword();
    
    expect(component.errorMessage).toBe('Por favor ingresa tu email para recuperar la contraseña');
  });

  it('should redirect to home if already authenticated', () => {
    spyOn(localStorage, 'getItem').and.returnValue('mock-token');
    
    component.ngOnInit();
    
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });
});
