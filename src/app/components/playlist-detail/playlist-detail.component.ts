import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PlaylistService } from '../../core/services/playlist.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-playlist-detail',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './playlist-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaylistDetailComponent {
  searchForm: FormGroup;
  playlist: any = null;   // resultado de la búsqueda
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private playlistService: PlaylistService) {
    this.searchForm = this.fb.group({
      name: ['']
    });
  }


  onSearch(): void {
    const name = this.searchForm.get('name')?.value?.trim();
    if (!name) {
      this.errorMessage = 'Debes ingresar un nombre';
      this.playlist = null;
      return;
    }

    this.playlistService.getPlaylistByName(name).subscribe({
      next: (res) => {
        this.playlist = res;
        this.errorMessage = null;
      },
      error: () => {
        this.playlist = null;
        this.errorMessage = 'No se encontró ninguna lista con ese nombre.';
      }
    });
  }




}
