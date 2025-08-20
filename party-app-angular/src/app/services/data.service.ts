import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Provider, Category, Service } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // Mock data - En el backend, estos datos vendrían de la base de datos
  // ENDPOINT: GET /api/categories
  private categories: Category[] = [
    { id: 'all', name: 'Todos', icon: '🎉' },
    { id: 'birthday', name: 'Cumpleaños', icon: '🎂' },
    { id: 'kids', name: 'Infantiles', icon: '🧸' },
    { id: 'decoration', name: 'Decoración', icon: '🎈' },
    { id: 'catering', name: 'Catering', icon: '🍰' },
    { id: 'entertainment', name: 'Animación', icon: '🎭' }
  ];

  // ENDPOINT: GET /api/providers
  private providers: Provider[] = [
    {
      id: '1',
      name: 'Fiesta Mágica',
      image: 'https://images.unsplash.com/photo-1654851364032-ca4d7a47341c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwZGVjb3JhdGlvbiUyMGJhbGxvb25zfGVufDF8fHx8MTc1NTUzMzM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.8,
      reviewCount: 234,
      deliveryTime: '45-60 min',
      location: 'Providencia',
      services: [
        {
          id: 's1',
          name: 'Decoración con Globos Premium',
          description: 'Arco de globos, centro de mesa y decoración completa',
          price: 85000,
          image: 'https://images.unsplash.com/photo-1654851364032-ca4d7a47341c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwZGVjb3JhdGlvbiUyMGJhbGxvb25zfGVufDF8fHx8MTc1NTUzMzM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          category: 'decoration',
          duration: '3 horas'
        },
        {
          id: 's2',
          name: 'Alquiler de Local',
          description: 'Salón completamente equipado para 50 personas',
          price: 120000,
          image: 'https://images.unsplash.com/photo-1600854109241-46990389fb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMHZlbnVlJTIwcmVudGFsJTIwc3BhY2V8ZW58MXx8fHwxNzU1NTMzMzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          category: 'venue',
          duration: '4 horas'
        }
      ]
    },
    {
      id: '2',
      name: 'Diversión Total',
      image: 'https://images.unsplash.com/photo-1537627856721-321efceec2a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHBhcnR5JTIwZW50ZXJ0YWlubWVudCUyMGNsb3dufGVufDF8fHx8MTc1NTUzMzM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.6,
      reviewCount: 189,
      deliveryTime: '30-45 min',
      location: 'Las Condes',
      services: [
        {
          id: 's3',
          name: 'Animador Profesional',
          description: 'Show de 2 horas con juegos, magia y payasito',
          price: 65000,
          image: 'https://images.unsplash.com/photo-1537627856721-321efceec2a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHBhcnR5JTIwZW50ZXJ0YWlubWVudCUyMGNsb3dufGVufDF8fHx8MTc1NTUzMzM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          category: 'entertainment',
          duration: '2 horas'
        },
        {
          id: 's4',
          name: 'Equipo de Sonido',
          description: 'Parlantes, micrófono y música para toda la fiesta',
          price: 35000,
          image: 'https://images.unsplash.com/photo-1698602807831-81066d89ed41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMG11c2ljJTIwZGolMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzU1NTMzMzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          category: 'music',
          duration: '4 horas'
        }
      ]
    },
    {
      id: '3',
      name: 'Delicias & Sabores',
      image: 'https://images.unsplash.com/photo-1753532629345-e0ff1ff87a89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMGNhdGVyaW5nJTIwZm9vZCUyMHBhcnR5fGVufDF8fHx8MTc1NTUzMzM0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.9,
      reviewCount: 312,
      deliveryTime: '60-75 min',
      location: 'Ñuñoa',
      services: [
        {
          id: 's5',
          name: 'Torta Personalizada',
          description: 'Torta de 2 pisos con decoración temática',
          price: 45000,
          image: 'https://images.unsplash.com/photo-1553803867-48ac36024cba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwYmlydGhkYXklMjBjYWtlJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzU1NTMzMzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          category: 'catering',
          duration: '1 día'
        },
        {
          id: 's6',
          name: 'Bocaditos para 30 personas',
          description: 'Variedad de bocaditos dulces y salados',
          price: 55000,
          image: 'https://images.unsplash.com/photo-1753532629345-e0ff1ff87a89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMGNhdGVyaW5nJTIwZm9vZCUyMHBhcnR5fGVufDF8fHx8MTc1NTUzMzM0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          category: 'catering',
          duration: '1 día'
        }
      ]
    }
  ];

  constructor() { }

  // ENDPOINT: GET /api/categories
  getCategories(): Observable<Category[]> {
    return of(this.categories);
  }

  // ENDPOINT: GET /api/providers
  getProviders(): Observable<Provider[]> {
    return of(this.providers);
  }

  // ENDPOINT: GET /api/providers/:id
  getProviderById(id: string): Observable<Provider | undefined> {
    const provider = this.providers.find(p => p.id === id);
    return of(provider);
  }

  // ENDPOINT: GET /api/providers?category=:category&search=:search
  getFilteredProviders(category?: string, search?: string): Observable<Provider[]> {
    let filtered = this.providers;

    if (search) {
      filtered = filtered.filter(provider => 
        provider.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category && category !== 'all') {
      filtered = filtered.filter(provider => 
        provider.services.some(service => service.category === category)
      );
    }

    return of(filtered);
  }

  // ENDPOINT: GET /api/services/:id
  getServiceById(id: string): Observable<Service | undefined> {
    for (const provider of this.providers) {
      const service = provider.services.find(s => s.id === id);
      if (service) {
        return of(service);
      }
    }
    return of(undefined);
  }
}
