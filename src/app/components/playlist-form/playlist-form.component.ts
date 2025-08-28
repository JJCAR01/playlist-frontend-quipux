import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PlaylistService } from '../../core/services/playlist.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-playlist-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './playlist-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaylistFormComponent {
  // Declaración del formulario principal
  playlistForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private playlistService: PlaylistService,
    private router: Router
  ) {
    // Inicializamos el formulario en el constructor para asegurar que esté disponible
    this.playlistForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      songs: this.fb.array([])
    });
  }

  onSubmit(): void {
    // Si el formulario no es válido, no hacemos nada.
    if (this.playlistForm.invalid) {
      // Opcional: marcar todos los campos como "touched" para mostrar errores
      this.playlistForm.markAllAsTouched();
      return;
    }

    this.playlistService.createPlaylist(this.playlistForm.value).subscribe({
      next: (response) => {
        console.log('Playlist creada con éxito!', response);
        this.router.navigate(['/lists']);
      },
      error: (err) => {
        console.error('Error al crear la playlist', err);
        // Podrías mostrar un mensaje de error al usuario aquí
      }
    });
  }

  get songs(): FormArray {
    return this.playlistForm.get('songs') as FormArray;
  }

  newSong(): FormGroup {
    return this.fb.group({
      title: [''],
      artist: [''],
      album: [''],
      anno: [''], // 'anno' en lugar de 'year' para que coincida con tu HTML
      genre: [''],
    });
  }

  // Método que se llama al hacer clic en el botón "Añadir Canción"
  addSong(): void {
    // Añade el nuevo FormGroup de canción al FormArray 'songs'
    this.songs.push(this.newSong());
  }

}
