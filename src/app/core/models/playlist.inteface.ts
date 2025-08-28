import { Song } from './song.interface';

export interface PlayList {
  name: string;
  description: string;
  songs: Song[];
}
