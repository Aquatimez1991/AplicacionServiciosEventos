import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

import { HomeComponent } from './home.component';
import { DataService } from '../../services/data.service';
import { CartService } from '../../services/cart.service';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, FormsModule, RouterTestingModule],
      providers: [DataService, CartService]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty arrays', () => {
    expect(component.categories).toEqual([]);
    expect(component.providers).toEqual([]);
    expect(component.filteredProviders).toEqual([]);
  });

  it('should have default values', () => {
    expect(component.searchQuery).toBe('');
    expect(component.selectedCategory).toBe('');
    expect(component.cartItemCount).toBe(0);
  });
});
