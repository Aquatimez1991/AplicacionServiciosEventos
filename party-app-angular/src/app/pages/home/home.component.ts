import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { DataService } from '../../services/data.service';
import { CartService } from '../../services/cart.service';
import { AuthService, User } from '../../services/auth.service';
import { Provider, Category } from '../../models/service.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  categories: Category[] = [];
  providers: Provider[] = [];
  filteredProviders: Provider[] = [];
  searchQuery: string = '';
  selectedCategory: string = '';
  cartItemCount: number = 0;
  
  // Auth properties
  isAuthenticated: boolean = false;
  currentUser: User | null = null;

  constructor(
    private dataService: DataService,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCategories();
    this.loadProviders();
    this.updateCartCount();
    this.loadAuthState();
  }

  loadCategories() {
    this.dataService.getCategories().subscribe(categories => {
      this.categories = categories;
    });
  }

  loadProviders() {
    this.dataService.getProviders().subscribe(providers => {
      this.providers = providers;
      this.filterProviders();
    });
  }

  loadAuthState() {
    this.isAuthenticated = this.authService.isAuthenticated();
    this.currentUser = this.authService.getCurrentUser();
    
    // Suscribirse a cambios en el estado de autenticación
    this.authService.currentUser$.subscribe(user => {
      this.isAuthenticated = user !== null;
      this.currentUser = user;
    });
  }

  onSearchChange() {
    this.filterProviders();
  }

  selectCategory(categoryId: string) {
    this.selectedCategory = this.selectedCategory === categoryId ? '' : categoryId;
    this.filterProviders();
  }

  filterProviders() {
    let filtered = this.providers;

    // Filtrar por búsqueda
    if (this.searchQuery) {
      filtered = filtered.filter(provider =>
        provider.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }

    // Filtrar por categoría
    if (this.selectedCategory && this.selectedCategory !== 'all') {
      filtered = filtered.filter(provider =>
        provider.services.some(service => service.category === this.selectedCategory)
      );
    }

    this.filteredProviders = filtered;
  }

  navigateToProvider(providerId: string) {
    this.router.navigate(['/provider', providerId]);
  }

  navigateToCart() {
    this.router.navigate(['/cart']);
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  navigateToProfile() {
    if (this.authService.isProvider()) {
      this.router.navigate(['/provider-profile']);
    } else {
      this.router.navigate(['/profile']);
    }
  }

  logout() {
    this.authService.logout();
    // Opcional: redirigir al home después del logout
    this.router.navigate(['/']);
  }

  updateCartCount() {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItemCount = items.reduce((count, item) => count + item.quantity, 0);
    });
  }
}
