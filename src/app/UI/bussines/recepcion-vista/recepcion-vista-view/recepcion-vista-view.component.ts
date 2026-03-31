import { Component } from '@angular/core';
import { RecepcionVista } from "../../../pages/recepcion-vista/recepcion-vista";
import { RecepcionVistaTrabajosComponent } from '../recepcion-vista-trabajos/recepcion-vista-trabajos.component';
import { RecepcionVistaTableComponent } from "../recepcion-vista-table/recepcion-vista-table.component";

@Component({
  selector: 'app-recepcion-vista-view',
  standalone: true,
  imports: [
    RecepcionVistaTrabajosComponent,
    RecepcionVistaTableComponent
],
  templateUrl: './recepcion-vista-view.component.html',
  styleUrl: './recepcion-vista-view.component.scss'
})
export class RecepcionVistaViewComponent {

}
