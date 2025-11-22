import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { EstudiantesComponent } from './components/estudiantes/estudiantes.component';
import { MateriasComponent } from './components/materias/materias.component';
import { AbaoutComponent } from './components/abaout/abaout.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'estudiantes', component: EstudiantesComponent},
    { path: 'materias', component: MateriasComponent},
    { path: 'about', component: AbaoutComponent}
];
