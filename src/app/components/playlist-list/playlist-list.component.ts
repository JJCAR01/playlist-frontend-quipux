import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PlaylistService } from '../../core/services/playlist.service';
import { PlayList } from '../../core/models/playlist.inteface';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-playlist-list',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './playlist-list.component.html',
})
export class PlaylistListComponent {
  playlists: PlayList[] = [];

  constructor(private playlistService: PlaylistService) { }

  ngOnInit(): void {
    this.loadPlaylists();
  }

  loadPlaylists(): void {
    this.playlistService.getPlaylists().subscribe(
      (data) => {
        this.playlists = data;
      },
      (error) => console.error('Error al cargar las listas de reproducción', error)
    );
  }

  deletePlaylist(name: string): void {
    if (confirm(`¿Estás seguro de que quieres eliminar la lista "${name}"?`)) {
      this.playlistService.deletePlaylist(name).subscribe({
        next: () => this.loadPlaylists(), // Recargar la lista después de borrar
        error: (err) => console.error('Error al eliminar la lista', err),
      });
    }
  }
}
