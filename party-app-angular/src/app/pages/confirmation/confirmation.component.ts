import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { CartService } from '../../services/cart.service';
import { Order } from '../../models/service.model';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent implements OnInit {
  orderId: string = '';
  orderDate: string = '';
  orderTotal: string = '';
  userName: string = '';
  userEmail: string = '';
  userPhone: string = '';

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadOrderDetails();
  }

  loadOrderDetails() {
    // En una aplicación real, estos datos vendrían del servicio de órdenes
    // Por ahora, usamos datos de ejemplo
    this.orderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    this.orderDate = new Date().toLocaleDateString('es-CL');
    this.orderTotal = this.cartService.formatPrice(0); // Se actualizaría con el total real
    
    // Cargar información del usuario actual
    this.cartService.getCurrentUser().subscribe(user => {
      if (user) {
        this.userName = user.name;
        this.userEmail = user.email;
        this.userPhone = user.phone;
      }
    });
  }

  navigateToHome() {
    this.router.navigate(['/']);
  }

  viewOrder() {
    // En una aplicación real, navegaría a una página de detalles de la orden
    alert('Funcionalidad de ver pedido en desarrollo');
  }
}
