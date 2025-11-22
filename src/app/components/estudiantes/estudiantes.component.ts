import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-estudiantes',
  imports: [NgFor],
  templateUrl: './estudiantes.component.html',
  styleUrl: './estudiantes.component.css'
})
export class EstudiantesComponent {
  estudiantes = ['Ana López', 'Carlos Ruiz', 'María Pérez', 'José Díaz'];
}
