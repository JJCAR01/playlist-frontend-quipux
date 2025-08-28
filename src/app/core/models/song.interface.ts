export interface Song {
  title: string;
  artist: string;
  album?: string;
  anno?: number;  // en la BD puede ser release_year, pero el DTO puede llamarse year
  genre?: string;
}
