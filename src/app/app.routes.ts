import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

function authGuard() {
  return !!localStorage.getItem('token');
}

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login.page').then((m) => m.LoginPage),
  },
  {
    path: 'detail/:id',
    loadComponent: () => import('./detail.page').then((m) => m.DetailPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
