import { Component } from '@angular/core';
import { TrabajosViewComponent } from "../../bussines/trabajos/trabajos-view/trabajos-view.component";

@Component({
  selector: 'app-trabajos-page',
  standalone: true,
  imports: [TrabajosViewComponent],
  templateUrl: './trabajos-page.component.html',
  styleUrl: './trabajos-page.component.scss'
})
export class TrabajosPageComponent {

}
