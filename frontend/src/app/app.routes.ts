import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'KARYVA | Global Business Operations', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  { path: 'services', title: 'Services | KARYVA', loadComponent: () => import('./pages/services').then((m) => m.Services) },
  { path: 'industries', title: 'Industries | KARYVA', loadComponent: () => import('./pages/industries').then((m) => m.Industries) },
  { path: 'how-we-work', title: 'How we work | KARYVA', loadComponent: () => import('./pages/process').then((m) => m.Process) },
  { path: 'about', title: 'About | KARYVA', loadComponent: () => import('./pages/about').then((m) => m.About) },
  { path: 'contact', title: 'Contact | KARYVA', loadComponent: () => import('./pages/contact').then((m) => m.Contact) },
  { path: 'privacy', title: 'Privacy | KARYVA', loadComponent: () => import('./pages/privacy').then((m) => m.Privacy) },
  { path: '**', title: 'Page not found | KARYVA', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
];
