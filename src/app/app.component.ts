import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PruebaService } from './UI/services/prueba.service';
import { HeaderComponent } from "./UI/core/header/header.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'gestion1';
  private _pruebaService = inject(PruebaService)

  addClient(){
    this._pruebaService.addClient()
  }
}
