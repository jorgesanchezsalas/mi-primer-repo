import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatAnchor } from "@angular/material/button";
import { MatDialog } from '@angular/material/dialog';
import { RecepcionTable } from '../../../componentes/tables/recepcion-table/recepcion-table';
import { RecepcionForm } from '../../../componentes/formularios/recepcion-form/recepcion-form';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ClientTable } from '../../../componentes/tables/client-table/client-table';
import { ClientSearchTable } from '../../../componentes/tables/client-search-table/client-search-table';
import { RecepcionService } from '../../services/recepcion-service';
import { ClientModel } from '../../../../domain/models/client.model';
import { Subscription } from 'rxjs';
import { ProductSearchTable } from '../../../componentes/tables/product-search-table/product-search-table';

import { ProductoDatos } from './producto-datos/producto-datos';
import { RecepcionUseCase } from '../../../../domain/usecases/recepcion-use-case';
import { ESTADOS, RecepcionModel } from '../../../../domain/models/recepcion.model';
import { ClienteDatos } from './cliente-datos/cliente-datos';
import { TrabajosComponent } from "../../../componentes/trabajos/trabajos.component";

@Component({
  selector: 'app-recepcion',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ProductoDatos,
    ClienteDatos,
    TrabajosComponent
],
  templateUrl: './recepcion.html',
  styleUrl: './recepcion.scss',
})
export class Recepcion{
  subscriptionClient = Subscription.EMPTY
  
  private _recepcionService = inject(RecepcionService)
  private _dialog = inject(MatDialog)
  private _recepcionUseCase = inject(RecepcionUseCase)
  cliente = this._recepcionService.getClient()
  producto = this._recepcionService.getProduct()
  recepcionForm = this._recepcionService.recepcionForm

  buscarCliente(){
    this._dialog.open(ClientSearchTable)
  }

  buscarProducto(){
    this._dialog.open(ProductSearchTable)
  }

  addRecepcion(){
    if(this.cliente()){
      const recepcion: RecepcionModel = {
        fecha: Date.now(),
        cliente: this.cliente(),
        celular: this.producto(),
        estado: ESTADOS.PENDIENTE,
        ...this.recepcionForm.value
      }
      this._recepcionUseCase.addRecepcion(recepcion)
    }
   }


}
