import { Component } from '@angular/core';
import { CajaViewComponent } from '../../bussines/caja/caja-view/caja-view.component';

@Component({
  selector: 'app-caja-page',
  standalone: true,
  imports: [CajaViewComponent],
  templateUrl: './caja-page.component.html',
  styleUrl: './caja-page.component.scss'
})
export class CajaPageComponent {

}
