import { Component } from '@angular/core';
import { TaskDetailComponent } from "../../components/task-detail/task-detail.component";

@Component({
  selector: 'tma-task-item-page',
  standalone: true,
  imports: [
    TaskDetailComponent
  ],
  templateUrl: './task-detail.page.html',
  styleUrl: './task-detail.page.scss'
})
export class TaskDetailPage {

}
