import { CommonModule } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { ClientForm } from "../../../componentes/formularios/client-form/client-form";
import { MatDialog } from '@angular/material/dialog';
import { ClientTable } from "../../../componentes/tables/client-table/client-table";
import { MatAnchor } from "@angular/material/button";
import { ClientService } from '../../services/client';
import { ClientViewComponent } from "../../bussines/client/client-view/client-view.component";

@Component({
  selector: 'app-cliente',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ClientTable,
    ClientViewComponent
],
  templateUrl: './cliente.html',
  styleUrl: './cliente.scss',
})
export class Cliente{
 
 private _dialog = inject(MatDialog)
 private _clientService = inject(ClientService)

  addClient(){
    this._clientService.editable = false
    this._dialog.open(ClientForm)
  }

}

