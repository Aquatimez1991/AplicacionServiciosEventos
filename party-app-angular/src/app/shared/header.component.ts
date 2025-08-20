import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatBadgeModule],
  template: `
    <div class="header-container">
      <div class="header-content">
        <div class="header-left">
          <button 
            *ngIf="showBackButton" 
            mat-icon-button 
            (click)="onBackClick.emit()"
            class="back-button"
          >
            <mat-icon>arrow_back</mat-icon>
          </button>
          <div class="header-title">
            <h1 *ngIf="title" class="title">{{ title }}</h1>
            <p *ngIf="subtitle" class="subtitle">{{ subtitle }}</p>
          </div>
        </div>
        
        <div class="header-right">
          <button 
            *ngIf="showCartButton" 
            mat-icon-button 
            (click)="onCartClick.emit()"
            class="cart-button"
          >
            <mat-icon matBadge="{{ cartItemCount }}" matBadgeColor="accent">
              shopping_cart
            </mat-icon>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header-container {
      background: white;
      border-bottom: 1px solid rgba(255, 107, 53, 0.3);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .header-content {
      max-width: 480px;
      margin: 0 auto;
      padding: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .back-button {
      color: #ff6b35;
    }

    .header-title {
      display: flex;
      flex-direction: column;
    }

    .title {
      font-size: 1.5rem;
      font-weight: bold;
      margin: 0;
      color: #333;
    }

    .subtitle {
      font-size: 0.875rem;
      margin: 0;
      color: #666;
    }

    .cart-button {
      color: #ff6b35;
      position: relative;
    }

    .cart-button mat-icon {
      font-size: 1.5rem;
    }
  `]
})
export class HeaderComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() showBackButton: boolean = false;
  @Input() showCartButton: boolean = false;
  @Input() cartItemCount: number = 0;

  @Output() onBackClick = new EventEmitter<void>();
  @Output() onCartClick = new EventEmitter<void>();
}
