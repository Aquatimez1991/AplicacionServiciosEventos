import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, retry, timeout, finalize } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  status: number;
  message: string;
  details?: any;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.apiUrl;
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Realiza una petición GET
   */
  get<T>(endpoint: string, params?: any): Observable<ApiResponse<T>> {
    this.setLoading(true);
    const url = this.buildUrl(endpoint);
    const httpParams = this.buildParams(params);

    return this.http.get<ApiResponse<T>>(url, { params: httpParams })
      .pipe(
        timeout(environment.backend.timeout),
        retry(environment.backend.retryAttempts),
        catchError(this.handleError.bind(this)),
        finalize(() => this.setLoading(false))
      );
  }

  /**
   * Realiza una petición POST
   */
  post<T>(endpoint: string, data?: any): Observable<ApiResponse<T>> {
    this.setLoading(true);
    const url = this.buildUrl(endpoint);
    const headers = this.getHeaders();

    return this.http.post<ApiResponse<T>>(url, data, { headers })
      .pipe(
        timeout(environment.backend.timeout),
        retry(environment.backend.retryAttempts),
        catchError(this.handleError.bind(this)),
        finalize(() => this.setLoading(false))
      );
  }

  /**
   * Realiza una petición PUT
   */
  put<T>(endpoint: string, data?: any): Observable<ApiResponse<T>> {
    this.setLoading(true);
    const url = this.buildUrl(endpoint);
    const headers = this.getHeaders();

    return this.http.put<ApiResponse<T>>(url, data, { headers })
      .pipe(
        timeout(environment.backend.timeout),
        retry(environment.backend.retryAttempts),
        catchError(this.handleError.bind(this)),
        finalize(() => this.setLoading(false))
      );
  }

  /**
   * Realiza una petición PATCH
   */
  patch<T>(endpoint: string, data?: any): Observable<ApiResponse<T>> {
    this.setLoading(true);
    const url = this.buildUrl(endpoint);
    const headers = this.getHeaders();

    return this.http.patch<ApiResponse<T>>(url, data, { headers })
      .pipe(
        timeout(environment.backend.timeout),
        retry(environment.backend.retryAttempts),
        catchError(this.handleError.bind(this)),
        finalize(() => this.setLoading(false))
      );
  }

  /**
   * Realiza una petición DELETE
   */
  delete<T>(endpoint: string): Observable<ApiResponse<T>> {
    this.setLoading(true);
    const url = this.buildUrl(endpoint);
    const headers = this.getHeaders();

    return this.http.delete<ApiResponse<T>>(url, { headers })
      .pipe(
        timeout(environment.backend.timeout),
        retry(environment.backend.retryAttempts),
        catchError(this.handleError.bind(this)),
        finalize(() => this.setLoading(false))
      );
  }

  /**
   * Sube un archivo
   */
  uploadFile<T>(endpoint: string, file: File, fieldName: string = 'file'): Observable<ApiResponse<T>> {
    this.setLoading(true);
    const url = this.buildUrl(endpoint);
    const formData = new FormData();
    formData.append(fieldName, file);

    return this.http.post<ApiResponse<T>>(url, formData)
      .pipe(
        timeout(environment.backend.timeout),
        retry(environment.backend.retryAttempts),
        catchError(this.handleError.bind(this)),
        finalize(() => this.setLoading(false))
      );
  }

  /**
   * Sube múltiples archivos
   */
  uploadFiles<T>(endpoint: string, files: File[], fieldName: string = 'files'): Observable<ApiResponse<T>> {
    this.setLoading(true);
    const url = this.buildUrl(endpoint);
    const formData = new FormData();
    
    files.forEach((file, index) => {
      formData.append(`${fieldName}[${index}]`, file);
    });

    return this.http.post<ApiResponse<T>>(url, formData)
      .pipe(
        timeout(environment.backend.timeout),
        retry(environment.backend.retryAttempts),
        catchError(this.handleError.bind(this)),
        finalize(() => this.setLoading(false))
      );
  }

  /**
   * Construye la URL completa
   */
  private buildUrl(endpoint: string): string {
    return `${this.baseUrl}/${endpoint.replace(/^\/+/, '')}`;
  }

  /**
   * Construye los parámetros de la URL
   */
  private buildParams(params?: any): HttpParams {
    if (!params) return new HttpParams();
    
    let httpParams = new HttpParams();
    Object.keys(params).forEach(key => {
      if (params[key] !== null && params[key] !== undefined) {
        httpParams = httpParams.set(key, params[key].toString());
      }
    });
    
    return httpParams;
  }

  /**
   * Obtiene los headers de la petición
   */
  private getHeaders(): HttpHeaders {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    // Agregar token de autenticación si existe
    const token = this.getAuthToken();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  /**
   * Obtiene el token de autenticación
   */
  private getAuthToken(): string | null {
    return localStorage.getItem(environment.auth.tokenKey);
  }

  /**
   * Maneja los errores de las peticiones HTTP
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ha ocurrido un error inesperado';

    if (error.error instanceof ErrorEvent) {
      // Error del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del servidor
      switch (error.status) {
        case 400:
          errorMessage = 'Solicitud incorrecta';
          break;
        case 401:
          errorMessage = 'No autorizado. Por favor, inicia sesión nuevamente';
          this.handleUnauthorized();
          break;
        case 403:
          errorMessage = 'Acceso denegado';
          break;
        case 404:
          errorMessage = 'Recurso no encontrado';
          break;
        case 422:
          errorMessage = 'Datos de entrada inválidos';
          break;
        case 429:
          errorMessage = 'Demasiadas solicitudes. Intenta más tarde';
          break;
        case 500:
          errorMessage = 'Error interno del servidor';
          break;
        case 503:
          errorMessage = 'Servicio no disponible temporalmente';
          break;
        default:
          errorMessage = `Error ${error.status}: ${error.statusText}`;
      }
    }

    // Log del error según la configuración
    if (environment.logging.enableConsole) {
      console.error('API Error:', {
        status: error.status,
        message: errorMessage,
        url: error.url,
        error: error.error
      });
    }

    const apiError: ApiError = {
      status: error.status,
      message: errorMessage,
      details: error.error
    };

    return throwError(() => apiError);
  }

  /**
   * Maneja el error de no autorizado
   */
  private handleUnauthorized(): void {
    // Limpiar datos de autenticación
    localStorage.removeItem(environment.auth.tokenKey);
    localStorage.removeItem(environment.auth.userKey);
    localStorage.removeItem(environment.auth.refreshTokenKey);
    
    // Redirigir al login (esto se manejará en el componente correspondiente)
    window.location.href = '/login';
  }

  /**
   * Establece el estado de carga
   */
  private setLoading(loading: boolean): void {
    this.loadingSubject.next(loading);
  }

  /**
   * Verifica si hay una petición en curso
   */
  get isLoading(): boolean {
    return this.loadingSubject.value;
  }
}
