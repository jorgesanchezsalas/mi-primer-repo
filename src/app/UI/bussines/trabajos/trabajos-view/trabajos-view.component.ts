import { Component } from '@angular/core';
import { TrabajosEstadosComponent } from "../trabajos-estados/trabajos-estados.component";
import { TrabajosTableComponent } from '../trabajos-table/trabajos-table.component';

@Component({
  selector: 'app-trabajos-view',
  standalone: true,
  imports: [TrabajosEstadosComponent,
    TrabajosTableComponent
  ],
  templateUrl: './trabajos-view.component.html',
  styleUrl: './trabajos-view.component.scss'
})
export class TrabajosViewComponent {

}
