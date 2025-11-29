import { Component } from '@angular/core';
import { TaskDetailComponent } from "../task-detail";

@Component({
  selector: 'tma-task-list',
  standalone: true,
  imports: [
    TaskDetailComponent
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {

}
