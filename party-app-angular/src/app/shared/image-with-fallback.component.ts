import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-with-fallback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <img 
      [src]="imageSrc" 
      [alt]="alt" 
      [class]="cssClass"
      (error)="onImageError()"
      (load)="onImageLoad()"
    />
  `,
  styles: [`
    img {
      display: block;
      max-width: 100%;
      height: auto;
    }
  `]
})
export class ImageWithFallbackComponent implements OnInit {
  @Input() src: string = '';
  @Input() alt: string = '';
  @Input() cssClass: string = '';
  @Input() fallbackSrc: string = 'assets/images/placeholder.jpg';

  imageSrc: string = '';

  ngOnInit() {
    this.imageSrc = this.src || this.fallbackSrc;
  }

  onImageError() {
    if (this.imageSrc !== this.fallbackSrc) {
      this.imageSrc = this.fallbackSrc;
    }
  }

  onImageLoad() {
    // Imagen cargada exitosamente
  }
}
