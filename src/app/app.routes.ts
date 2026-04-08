import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Bienvenida } from './pages/bienvenida/bienvenida';
import { SobreMi } from './pages/sobre-mi/sobre-mi';
import { Error } from './pages/error/error';

export const routes: Routes = [
  {
    path: '',
    component: Login
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'registro',
    component: Registro
  },
  {
    path: 'bienvenida',
    component: Bienvenida
  },
  {
    path: 'sobre-mi',
    component: SobreMi
  },
  {
    path: '**',
    component: Error
  }
];
