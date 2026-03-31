import { Component } from '@angular/core';
import { RecepcionTable } from '../../../componentes/tables/recepcion-table/recepcion-table';
import { TrabajosComponent } from "../../../componentes/trabajos/trabajos.component";
import { RecepcionVistaTrabajosComponent } from "../../bussines/recepcion-vista/recepcion-vista-trabajos/recepcion-vista-trabajos.component";
import { RecepcionVistaViewComponent } from "../../bussines/recepcion-vista/recepcion-vista-view/recepcion-vista-view.component";

@Component({
  selector: 'app-recepcion-vista',
  standalone: true,
  imports: [
    RecepcionVistaViewComponent
],
  templateUrl: './recepcion-vista.html',
  styleUrl: './recepcion-vista.scss',
})
export class RecepcionVista {}
