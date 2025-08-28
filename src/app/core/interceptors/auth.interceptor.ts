import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Aquí puedes obtener el usuario y la contraseña de un servicio de autenticación
    // o del local storage después de un login.
    const username = 'admin'; // Reemplazar con el usuario real
    const password = 'admin123'; // Reemplazar con la contraseña real
    const basicAuthHeader = 'Basic ' + btoa(username + ':' + password);

    const authReq = request.clone({
      headers: request.headers.set('Authorization', basicAuthHeader)
    });

    return next.handle(authReq);
  }
}
