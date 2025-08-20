import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/service.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  cartTotal: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCartItems();
    this.loadCartTotal();
  }

  loadCartItems() {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.loadCartTotal();
    });
  }

  loadCartTotal() {
    this.cartTotal = this.cartService.getCartTotal();
  }

  updateQuantity(serviceId: string, providerId: string, newQuantity: number) {
    if (newQuantity > 0) {
      this.cartService.updateQuantity(serviceId, providerId, newQuantity);
    } else {
      this.removeItem(serviceId, providerId);
    }
  }

  removeItem(serviceId: string, providerId: string) {
    this.cartService.removeFromCart(serviceId, providerId);
  }

  goBack() {
    this.router.navigate(['/']);
  }

  navigateToHome() {
    this.router.navigate(['/']);
  }

  navigateToCheckout() {
    this.router.navigate(['/checkout']);
  }

  formatPrice(price: number): string {
    return this.cartService.formatPrice(price);
  }
}
