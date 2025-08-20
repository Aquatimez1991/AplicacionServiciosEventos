import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { ProviderComponent } from './provider.component';
import { DataService } from '../../services/data.service';
import { CartService } from '../../services/cart.service';

describe('ProviderComponent', () => {
  let component: ProviderComponent;
  let fixture: ComponentFixture<ProviderComponent>;
  let dataService: jasmine.SpyObj<DataService>;
  let cartService: jasmine.SpyObj<CartService>;

  beforeEach(async () => {
    const dataServiceSpy = jasmine.createSpyObj('DataService', ['getProviderById']);
    const cartServiceSpy = jasmine.createSpyObj('CartService', ['getCartItems', 'addToCart', 'formatPrice']);

    await TestBed.configureTestingModule({
      imports: [ProviderComponent, RouterTestingModule],
      providers: [
        { provide: DataService, useValue: dataServiceSpy },
        { provide: CartService, useValue: cartServiceSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => '1'
              }
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProviderComponent);
    component = fixture.componentInstance;
    dataService = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    cartService = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with null provider', () => {
    expect(component.provider).toBeNull();
  });

  it('should initialize with zero cart item count', () => {
    expect(component.cartItemCount).toBe(0);
  });
});
