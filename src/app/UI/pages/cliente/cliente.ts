import { CommonModule } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { ClientForm } from "../../../componentes/formularios/client-form/client-form";
import { MatDialog } from '@angular/material/dialog';
import { ClientTable } from "../../../componentes/tables/client-table/client-table";
import { MatAnchor } from "@angular/material/button";
import { ClientService } from '../../services/client';

@Component({
  selector: 'app-cliente',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ClientTable,
    
],
  templateUrl: './cliente.html',
  styleUrl: './cliente.scss',
})
export class Cliente{
 
 private _dialog = inject(MatDialog)
 private _clientService = inject(ClientService)

  addClient(){
    this._clientService.formEdit = false
    this._dialog.open(ClientForm)
  }

}

