import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsersComponent } from './users-component/users-component';

@Component({
  standalone:true,
  selector: 'app-root',
  imports: [RouterOutlet,UsersComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Frotendui');
}
