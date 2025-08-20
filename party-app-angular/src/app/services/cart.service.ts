import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem, Service, Provider, User, Order } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  private currentUser = new BehaviorSubject<User | null>(null);

  constructor() {
    // Cargar carrito desde localStorage si existe
    const savedCart = localStorage.getItem('party-app-cart');
    if (savedCart) {
      this.cartItems.next(JSON.parse(savedCart));
    }
  }

  // Obtener items del carrito como observable
  getCartItems(): Observable<CartItem[]> {
    return this.cartItems.asObservable();
  }

  // Obtener items del carrito como valor actual
  getCartItemsValue(): CartItem[] {
    return this.cartItems.value;
  }

  // Agregar item al carrito
  // ENDPOINT: POST /api/cart/add
  addToCart(service: Service, provider: Provider): void {
    const currentItems = this.cartItems.value;
    const existingItem = currentItems.find(item => 
      item.id === service.id && item.providerId === provider.id
    );

    if (existingItem) {
      // Actualizar cantidad
      const updatedItems = currentItems.map(item =>
        item.id === service.id && item.providerId === provider.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      this.updateCart(updatedItems);
    } else {
      // Agregar nuevo item
      const newItem: CartItem = {
        ...service,
        quantity: 1,
        providerId: provider.id,
        providerName: provider.name
      };
      this.updateCart([...currentItems, newItem]);
    }
  }

  // Actualizar cantidad de un item
  // ENDPOINT: PUT /api/cart/update/:itemId
  updateQuantity(itemId: string, providerId: string, quantity: number): void {
    const currentItems = this.cartItems.value;
    
    if (quantity <= 0) {
      // Remover item si cantidad es 0 o menor
      const updatedItems = currentItems.filter(item => 
        !(item.id === itemId && item.providerId === providerId)
      );
      this.updateCart(updatedItems);
    } else {
      // Actualizar cantidad
      const updatedItems = currentItems.map(item =>
        item.id === itemId && item.providerId === providerId
          ? { ...item, quantity }
          : item
      );
      this.updateCart(updatedItems);
    }
  }

  // Remover item del carrito
  // ENDPOINT: DELETE /api/cart/remove/:itemId
  removeFromCart(itemId: string, providerId: string): void {
    const currentItems = this.cartItems.value;
    const updatedItems = currentItems.filter(item => 
      !(item.id === itemId && item.providerId === providerId)
    );
    this.updateCart(updatedItems);
  }

  // Limpiar carrito
  // ENDPOINT: DELETE /api/cart/clear
  clearCart(): void {
    this.updateCart([]);
  }

  // Calcular total del carrito
  getCartTotal(): number {
    return this.cartItems.value.reduce((total, item) => 
      total + (item.price * item.quantity), 0
    );
  }

  // Obtener cantidad total de items
  getCartItemCount(): number {
    return this.cartItems.value.reduce((count, item) => count + item.quantity, 0);
  }

  // Verificar si el carrito está vacío
  isCartEmpty(): boolean {
    return this.cartItems.value.length === 0;
  }

  // Actualizar carrito y guardar en localStorage
  private updateCart(items: CartItem[]): void {
    this.cartItems.next(items);
    localStorage.setItem('party-app-cart', JSON.stringify(items));
  }

  // Usuario actual
  getCurrentUser(): Observable<User | null> {
    return this.currentUser.asObservable();
  }

  setCurrentUser(user: User | null): void {
    this.currentUser.next(user);
  }

  // Crear orden
  // ENDPOINT: POST /api/orders
  createOrder(paymentMethod: string): Order {
    const order: Order = {
      id: this.generateOrderId(),
      items: this.cartItems.value,
      total: this.getCartTotal(),
      user: this.currentUser.value!,
      paymentMethod,
      status: 'pending',
      createdAt: new Date()
    };

    // En el backend, aquí se guardaría la orden en la base de datos
    // y se enviaría confirmación por email
    
    // Limpiar carrito después de crear la orden
    this.clearCart();
    
    return order;
  }

  // Generar ID único para la orden
  private generateOrderId(): string {
    return Math.random().toString(36).substr(2, 9).toUpperCase();
  }

  // Formatear precio en pesos chilenos
  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-CL', { 
      style: 'currency', 
      currency: 'CLP' 
    }).format(price);
  }
}
