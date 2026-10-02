import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./UI/core/header/header.component";
import { AuthService } from './UI/services/auth.service';
import { UserModel } from '../domain/models/user.model';
import { LoginComponent } from "./UI/pages/login/login.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  authService = inject(AuthService)
  
}
