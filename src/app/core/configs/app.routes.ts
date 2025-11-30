import { Routes } from '@angular/router';
import { authenticationGuard } from "@task-master-app/features/authentication";

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'taken',
  },
  {
    path: 'taken',
    loadComponent: () => import('@task-master-app/features/task').then(c => c.TaskListPage),
  },
  {
    path: 'taken/:id',
    loadComponent: () => import('@task-master-app/features/task').then(c => c.TaskDetailPage),
    canActivate: [authenticationGuard],
  },
  {
    path: 'login',
    loadComponent: () => import('@task-master-app/features/authentication').then(m => m.LoginPage),
  },
  {
    path: '**',
    redirectTo: 'taken',
  }
];
