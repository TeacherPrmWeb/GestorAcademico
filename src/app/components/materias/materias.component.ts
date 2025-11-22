import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Materia } from '../../models/materia.model';

@Component({
  selector: 'app-materias',
  imports: [NgFor],
  templateUrl: './materias.component.html',
  styleUrl: './materias.component.css'
})
export class MateriasComponent {
  // materias = ['Matemáticas', 'Programación', 'Redes', 'Base de Datos'] 

  materias: Materia[] = [{
    id: 1,
    nombre: "Programacion",
    creditos: 4
  },
  {
    id: 2,
    nombre: "Matematicas",
    creditos: 2
  },
  {
    id: 3,
    nombre: "Redes",
    creditos: 2
  },
  {
    id: 2,
    nombre: "Base de datos",
    creditos: 2
  }]
}
