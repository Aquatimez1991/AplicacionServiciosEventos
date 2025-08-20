import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

import { CheckoutComponent } from './checkout.component';
import { CartService } from '../../services/cart.service';

describe('CheckoutComponent', () => {
  let component: CheckoutComponent;
  let fixture: ComponentFixture<CheckoutComponent>;
  let cartService: jasmine.SpyObj<CartService>;

  beforeEach(async () => {
    const cartServiceSpy = jasmine.createSpyObj('CartService', [
      'getCartItems',
      'getCartTotal',
      'formatPrice',
      'createOrder',
      'clearCart'
    ]);

    await TestBed.configureTestingModule({
      imports: [CheckoutComponent, FormsModule, RouterTestingModule],
      providers: [
        { provide: CartService, useValue: cartServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
    cartService = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty user info', () => {
    expect(component.userInfo.name).toBe('');
    expect(component.userInfo.email).toBe('');
    expect(component.userInfo.phone).toBe('');
    expect(component.userInfo.address).toBe('');
    expect(component.userInfo.paymentMethod).toBe('');
  });

  it('should initialize with empty cart items', () => {
    expect(component.cartItems).toEqual([]);
  });

  it('should initialize with zero cart total', () => {
    expect(component.cartTotal).toBe(0);
  });
});
