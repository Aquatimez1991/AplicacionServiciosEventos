/**
 * Configuración de endpoints del backend
 * Este archivo centraliza todas las rutas de la API
 */

export const API_ENDPOINTS = {
  // Autenticación
  AUTH: {
    LOGIN: 'auth/login',
    REGISTER: 'auth/register',
    LOGOUT: 'auth/logout',
    REFRESH_TOKEN: 'auth/refresh',
    FORGOT_PASSWORD: 'auth/forgot-password',
    RESET_PASSWORD: 'auth/reset-password',
    GOOGLE_LOGIN: 'auth/google',
    FACEBOOK_LOGIN: 'auth/facebook',
    VERIFY_EMAIL: 'auth/verify-email'
  },

  // Usuarios
  USERS: {
    PROFILE: 'users/profile',
    UPDATE_PROFILE: 'users/profile',
    CHANGE_PASSWORD: 'users/change-password',
    DELETE_ACCOUNT: 'users/account',
    ORDER_HISTORY: 'users/orders',
    FAVORITES: 'users/favorites',
    NOTIFICATIONS: 'users/notifications',
    UPLOAD_AVATAR: 'users/avatar'
  },

  // Proveedores
  PROVIDERS: {
    PROFILE: 'providers/profile',
    UPDATE_PROFILE: 'providers/profile',
    SERVICES: 'providers/services',
    CREATE_SERVICE: 'providers/services',
    UPDATE_SERVICE: (id: string) => `providers/services/${id}`,
    DELETE_SERVICE: (id: string) => `providers/services/${id}`,
    ORDERS: 'providers/orders',
    UPLOAD_SERVICE_IMAGE: (id: string) => `providers/services/${id}/image`,
    STATISTICS: 'providers/statistics',
    REVIEWS: 'providers/reviews'
  },

  // Servicios
  SERVICES: {
    LIST: 'services',
    DETAILS: (id: string) => `services/${id}`,
    SEARCH: 'services/search',
    CATEGORIES: 'services/categories',
    POPULAR: 'services/popular',
    RECOMMENDED: 'services/recommended',
    BY_PROVIDER: (providerId: string) => `services/provider/${providerId}`,
    BY_CATEGORY: (categoryId: string) => `services/category/${categoryId}`
  },

  // Pedidos
  ORDERS: {
    CREATE: 'orders',
    LIST: 'orders',
    DETAILS: (id: string) => `orders/${id}`,
    UPDATE_STATUS: (id: string) => `orders/${id}/status`,
    CANCEL: (id: string) => `orders/${id}/cancel`,
    PAYMENT: (id: string) => `orders/${id}/payment`,
    TRACKING: (id: string) => `orders/${id}/tracking`
  },

  // Carrito
  CART: {
    GET: 'cart',
    ADD_ITEM: 'cart/items',
    UPDATE_ITEM: (id: string) => `cart/items/${id}`,
    REMOVE_ITEM: (id: string) => `cart/items/${id}`,
    CLEAR: 'cart/clear',
    APPLY_COUPON: 'cart/coupon',
    REMOVE_COUPON: 'cart/coupon'
  },

  // Categorías
  CATEGORIES: {
    LIST: 'categories',
    DETAILS: (id: string) => `categories/${id}`,
    POPULAR: 'categories/popular'
  },

  // Reseñas
  REVIEWS: {
    LIST: (serviceId: string) => `services/${serviceId}/reviews`,
    CREATE: (serviceId: string) => `services/${serviceId}/reviews`,
    UPDATE: (id: string) => `reviews/${id}`,
    DELETE: (id: string) => `reviews/${id}`,
    BY_USER: 'users/reviews'
  },

  // Notificaciones
  NOTIFICATIONS: {
    LIST: 'notifications',
    MARK_READ: (id: string) => `notifications/${id}/read`,
    MARK_ALL_READ: 'notifications/read-all',
    SETTINGS: 'notifications/settings'
  },

  // Archivos
  UPLOAD: {
    IMAGE: 'upload/image',
    DOCUMENT: 'upload/document',
    MULTIPLE: 'upload/multiple'
  },

  // Configuración
  CONFIG: {
    APP_SETTINGS: 'config/app',
    PAYMENT_METHODS: 'config/payment-methods',
    COUNTRIES: 'config/countries',
    CURRENCIES: 'config/currencies'
  },

  // Webhooks
  WEBHOOKS: {
    PAYMENT: 'webhooks/payment',
    NOTIFICATION: 'webhooks/notification'
  }
};

/**
 * Construye una URL completa para un endpoint
 */
export function buildApiUrl(endpoint: string, baseUrl?: string): string {
  const apiBaseUrl = baseUrl || 'http://localhost:3000/api';
  return `${apiBaseUrl}/${endpoint.replace(/^\/+/, '')}`;
}

/**
 * Parámetros de paginación por defecto
 */
export const DEFAULT_PAGINATION = {
  page: 1,
  limit: 10,
  sortBy: 'createdAt',
  sortOrder: 'desc'
};

/**
 * Headers comunes para las peticiones
 */
export const COMMON_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'X-Requested-With': 'XMLHttpRequest'
};
