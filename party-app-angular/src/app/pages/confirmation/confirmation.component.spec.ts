import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ConfirmationComponent } from './confirmation.component';
import { CartService } from '../../services/cart.service';

describe('ConfirmationComponent', () => {
  let component: ConfirmationComponent;
  let fixture: ComponentFixture<ConfirmationComponent>;
  let cartService: jasmine.SpyObj<CartService>;

  beforeEach(async () => {
    const cartServiceSpy = jasmine.createSpyObj('CartService', [
      'getCurrentUser',
      'formatPrice'
    ]);

    await TestBed.configureTestingModule({
      imports: [ConfirmationComponent, RouterTestingModule],
      providers: [
        { provide: CartService, useValue: cartServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmationComponent);
    component = fixture.componentInstance;
    cartService = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.orderId).toBe('');
    expect(component.orderDate).toBe('');
    expect(component.orderTotal).toBe('');
    expect(component.userName).toBe('');
    expect(component.userEmail).toBe('');
    expect(component.userPhone).toBe('');
  });
});
