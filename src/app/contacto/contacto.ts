import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {

  private formularioBuilder = inject(FormBuilder);

  formularioContacto = this.formularioBuilder.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    mensaje: ['', [Validators.required, Validators.minLength(10)]]
  });

  enviar() {
    if (this.formularioContacto.valid) {
      alert('Formulario enviado correctamente');
      this.formularioContacto.reset();
    } else {
      alert('Revisa los datos ingresados');
      this.formularioContacto.markAllAsTouched();
    }
  }
}
