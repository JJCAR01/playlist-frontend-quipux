import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/envinroments';
import { catchError, map, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token_basic';

  constructor(private http: HttpClient) {}

  /** Genera y guarda el token Basic (base64 user:pass) y valida con un ping */
  login(username: string, password: string) {
    const token = btoa(`${username}:${password}`);
    // Hacemos un ping seguro para validar credenciales (GET /lists)
    return this.http.get(`${environment.apiUrl}/lists`, {
      headers: { Authorization: `Basic ${token}` }
    }).pipe(
      tap(() => localStorage.setItem(this.TOKEN_KEY, token)),
      map(() => true),
      catchError(() => of(false))
    );
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  get token(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }
}
