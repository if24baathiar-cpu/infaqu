import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full',
  },
  {
    path: 'splash',
    loadComponent: () =>
      import('./pages/splash/splash.page').then(m => m.SplashPage),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(m => m.HomePage),
    canActivate: [authGuard],
  },
  {
    path: 'donasi',
    loadComponent: () =>
      import('./pages/donasi/donasi.page').then(m => m.DonasiPage),
    canActivate: [authGuard],
  },
  {
    path: 'program',
    loadComponent: () =>
      import('./pages/program/program.page').then(m => m.ProgramPage),
    canActivate: [authGuard],
  },
  {
    path: 'laporan',
    loadComponent: () =>
      import('./pages/laporan/laporan.page').then(m => m.LaporanPage),
    canActivate: [authGuard],
  },
  {
    path: 'tentang',
    loadComponent: () =>
      import('./pages/tentang/tentang.page').then(m => m.TentangPage),
    canActivate: [authGuard],
  },
  {
    path: 'admin-login',
    loadComponent: () =>
      import('./pages/admin-login/admin-login.page').then(m => m.AdminLoginPage),
  },
  {
    path: 'admin-dashboard',
    loadComponent: () =>
      import('./pages/admin-dashboard/admin-dashboard.page').then(m => m.AdminDashboardPage),
    canActivate: [adminGuard],
  },
  {
    path: 'admin-kelola',
    loadComponent: () =>
      import('./pages/admin-kelola/admin-kelola.page').then(m => m.AdminKelolaPage),
    canActivate: [adminGuard],
  },
  {
    path: 'admin-program',
    loadComponent: () =>
      import('./pages/admin-program/admin-program.page').then(m => m.AdminProgramPage),
    canActivate: [adminGuard],
  },
  {
    path: '**',
    redirectTo: 'splash',
  },
];