import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserInteractionComponent } from '../user-interaction/user-interaction';
import { Home } from '../home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, UserInteractionComponent],
  templateUrl: './app.html',
  styleUrl: './app.less'
})
export class App {
  protected readonly title = signal('my-app');
}
