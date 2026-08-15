import { Component, inject, signal } from '@angular/core';
import { Personaje } from '../service/personaje';

@Component({
  selector: 'app-personajes',
  imports: [],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css',
})
export class Personajes {

  private personajeService = inject(Personaje);

  personajes = signal<any[]>([]);

  ngOnInit() {
    this.personajeService.obtenerPersonajes().subscribe(data => {
      this.personajes.set(data.results);
      console.log(this.personajes());
    });
  }

}