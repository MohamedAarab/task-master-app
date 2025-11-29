import { Component } from '@angular/core';
import { TaskListComponent } from "../../components";

@Component({
  selector: 'tma-task-list-page',
  standalone: true,
  imports: [
    TaskListComponent
  ],
  templateUrl: './task-list.page.html',
  styleUrl: './task-list.page.scss'
})
export class TaskListPage {

}
