export const environment = {
  production: false,
  apiUrl: 'https://staging-api.partyapp.com/api', // URL de staging del backend
  // Configuraciones del backend
  backend: {
    baseUrl: 'https://staging-api.partyapp.com',
    apiVersion: 'v1',
    timeout: 30000, // 30 segundos
    retryAttempts: 3
  },
  // Configuraciones de autenticación
  auth: {
    tokenKey: 'authToken',
    userKey: 'userData',
    refreshTokenKey: 'refreshToken',
    tokenExpiryKey: 'tokenExpiry'
  },
  // Configuraciones de la aplicación
  app: {
    name: 'PartyApp (Staging)',
    version: '1.0.0',
    defaultLanguage: 'es',
    supportedLanguages: ['es', 'en']
  },
  // Configuraciones de paginación
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 100,
    pageSizeOptions: [5, 10, 25, 50, 100]
  },
  // Configuraciones de archivos
  upload: {
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
    allowedDocumentTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  },
  // Configuraciones de notificaciones
  notifications: {
    position: 'top-right',
    duration: 5000,
    maxNotifications: 5
  },
  // Configuraciones de caché
  cache: {
    ttl: 5 * 60 * 1000, // 5 minutos
    maxSize: 100
  },
  // Configuraciones de logging
  logging: {
    level: 'warn', // Warnings y errores en staging
    enableConsole: true,
    enableRemote: true
  }
};
