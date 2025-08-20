import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { DataService } from '../../services/data.service';
import { CartService } from '../../services/cart.service';
import { Provider, Service } from '../../models/service.model';

@Component({
  selector: 'app-provider',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './provider.component.html',
  styleUrls: ['./provider.component.css']
})
export class ProviderComponent implements OnInit {
  provider: Provider | null = null;
  cartItemCount: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.loadProvider();
    this.updateCartCount();
  }

  loadProvider() {
    const providerId = this.route.snapshot.paramMap.get('id');
    if (providerId) {
      this.dataService.getProviderById(providerId).subscribe(provider => {
        this.provider = provider || null;
      });
    }
  }

  addToCart(service: Service) {
    if (this.provider) {
      this.cartService.addToCart(service, this.provider);
    }
  }

  goBack() {
    this.router.navigate(['/']);
  }

  navigateToCart() {
    this.router.navigate(['/cart']);
  }

  updateCartCount() {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItemCount = items.reduce((count, item) => count + item.quantity, 0);
    });
  }

  formatPrice(price: number): string {
    return this.cartService.formatPrice(price);
  }
}
