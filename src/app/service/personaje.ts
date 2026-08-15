import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Personaje {

  private http = inject(HttpClient);
  private apiUrl = 'https://rickandmortyapi.com/api/character';

  obtenerPersonajes() {
    return this.http.get<any>(this.apiUrl);    
  }

}