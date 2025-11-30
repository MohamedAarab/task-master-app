import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigationComponent } from "./shared/components";
import { NotificationComponent } from "@task-master-app/features/notification";

@Component({
  selector: 'tma-root',
  standalone: true,
  imports: [RouterOutlet, NavigationComponent, NotificationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  title = 'task-master-app';
}
