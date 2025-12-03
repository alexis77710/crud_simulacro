import { Routes } from '@angular/router';
import { CrearComponent } from './components/crear/crear.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
    // redireccion por defecto (si entra a localhost:4200)
    { path: '', redirectTo: 'home', pathMatch: 'full'},

    { path: 'home', component: HomeComponent},
    { path: 'formulario', component: CrearComponent},
];
