import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Personajes } from './personajes/personajes';
import { Contacto } from './contacto/contacto';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'personajes', component: Personajes },
  { path: 'contacto', component: Contacto },
  { path: '**', component: Home }
];
