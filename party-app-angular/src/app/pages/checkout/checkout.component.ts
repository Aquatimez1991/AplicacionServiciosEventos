import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { CartService } from '../../services/cart.service';
import { CartItem, User } from '../../models/service.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  userInfo: User = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };
  
  paymentMethod: string = '';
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
    });
  }

  loadCartTotal() {
    this.cartTotal = this.cartService.getCartTotal();
  }

  onSubmit() {
    if (this.cartItems.length === 0) {
      alert('Tu carrito está vacío');
      return;
    }

    if (!this.paymentMethod) {
      alert('Por favor selecciona un método de pago');
      return;
    }

    // Guardar información del usuario
    this.cartService.setCurrentUser(this.userInfo);
    
    // Crear la orden
    const order = this.cartService.createOrder(this.paymentMethod);
    
    // Navegar a la página de confirmación
    this.router.navigate(['/confirmation']);
  }

  goBack() {
    this.router.navigate(['/cart']);
  }

  formatPrice(price: number): string {
    return this.cartService.formatPrice(price);
  }
}
