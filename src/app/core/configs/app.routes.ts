import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('@task-master-app/features/task').then(c => c.TaskListPage),
  },
  {
    path: 'detail',
    loadComponent: () => import('@task-master-app/features/task').then(c => c.TaskDetailPage),
  }
];
