import { Component } from '@angular/core';
import { TaskListComponent } from "../../components";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'tma-task-list-page',
  standalone: true,
  imports: [
    TaskListComponent,
    RouterLink
  ],
  templateUrl: './task-list.page.html',
  styleUrl: './task-list.page.scss'
})
export class TaskListPage {

}
