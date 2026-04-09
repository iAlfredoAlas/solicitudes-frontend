import { Routes } from '@angular/router';
import { Solicitudes } from './pages/solicitudes/solicitudes';
import { Resumen } from './pages/resumen/resumen';

export const routes: Routes = [
  { path: '', redirectTo: 'solicitudes', pathMatch: 'full' },
  { path: 'solicitudes', component: Solicitudes },
  { path: 'resumen', component: Resumen }
];