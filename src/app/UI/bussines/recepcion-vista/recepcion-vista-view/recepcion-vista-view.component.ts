import { Component, inject } from '@angular/core';
import { RecepcionVistaTrabajosComponent } from '../recepcion-vista-trabajos/recepcion-vista-trabajos.component';
import { RecepcionVistaTableComponent } from "../recepcion-vista-table/recepcion-vista-table.component";
import { RecepcionModel } from '../../../../../domain/models/recepcion.model';
import { DatosRecepcionService } from '../../../services/datos-recepcion.service';
import { RecepcionesTableComponent } from "../components/recepciones-table/recepciones-table.component";

@Component({
  selector: 'app-recepcion-vista-view',
  standalone: true,
  imports: [
    RecepcionVistaTrabajosComponent,
    RecepcionesTableComponent
],
  templateUrl: './recepcion-vista-view.component.html',
  styleUrl: './recepcion-vista-view.component.scss'
})
export class RecepcionVistaViewComponent {
}
