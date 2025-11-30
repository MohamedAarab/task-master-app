import { Routes } from '@angular/router';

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
  },
  {
    path: '**',
    redirectTo: 'taken',
  }
];
