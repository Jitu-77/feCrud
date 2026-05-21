import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GetUsersComponent } from './get-users/get-users.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,GetUsersComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'feCrud';
}
