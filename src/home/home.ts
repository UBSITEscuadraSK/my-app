import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.less'
})
export class Home {

}

export class HomeComponent {
  appTitle: string = 'Welcome to Angular 20';
  userImageUrl: string = 'assets/images/user-avatar.png';
  isHighlighted: boolean = true;
  currentDate: Date = new Date();
  }