import { PlayList } from './../models/playlist.inteface';
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/envinroments';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  private apiUrl = `${environment.apiUrl}/lists`;
// Usuario y contraseña para Basic Auth
  private username = 'admin';
  private password = 'admin123';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const credentials = btoa(`${this.username}:${this.password}`);
    return new HttpHeaders({
      'Authorization': `Basic ${credentials}`
    });
  }

  getPlaylists(): Observable<PlayList[]> {
    return this.http.get<PlayList[]>(this.apiUrl, { headers: this.getAuthHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  getPlaylistByName(listName: string): Observable<PlayList> {
    return this.http.get<PlayList>(`${this.apiUrl}/${listName}`,{ headers: this.getAuthHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Crea una nueva lista de reproducción.
   * @param playlist La nueva lista de reproducción.
   */
  createPlaylist(playlist: PlayList): Observable<PlayList> {
    return this.http.post<PlayList>(this.apiUrl, playlist, { headers: this.getAuthHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Borra una lista de reproducción.
   * @param listName El nombre de la lista a eliminar.
   */
  deletePlaylist(listName: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${listName}`,{ headers: this.getAuthHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    // Lógica centralizada de manejo de errores.
    console.error(`Backend returned code ${error.status}, body was: `, error.error);
    return throwError(() => new Error('Algo salió mal; por favor, inténtelo de nuevo más tarde.'));
  }
}
