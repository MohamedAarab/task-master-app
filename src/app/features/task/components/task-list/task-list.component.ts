import { Component } from '@angular/core';
import { TaskItemComponent } from "../task-item";

@Component({
  selector: 'tma-task-list',
  standalone: true,
  imports: [
    TaskItemComponent
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {

}
