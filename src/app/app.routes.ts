import { Routes } from '@angular/router';
import { PlaylistListComponent } from './components/playlist-list/playlist-list.component';
import { PlaylistFormComponent } from './components/playlist-form/playlist-form.component';
import { PlaylistDetailComponent } from './components/playlist-detail/playlist-detail.component';

export const routes: Routes = [

  {
  path: '',
    component: PlaylistListComponent
  },
  {
    path: 'lists/new',
    component: PlaylistFormComponent
  },
  {
    path: 'search',
    component: PlaylistDetailComponent
  },
];
