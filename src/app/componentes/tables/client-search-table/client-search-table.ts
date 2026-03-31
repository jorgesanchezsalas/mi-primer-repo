import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../../domain/models/client.model';
import { RecepcionService } from '../../../UI/services/recepcion-service';
import { MatDialogModule } from '@angular/material/dialog';


@Component({
  selector: 'app-client-search-table',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
  ],
  templateUrl: './client-search-table.html',
  styleUrl: './client-search-table.scss',
})
export class ClientSearchTable {
  clientes: ClientModel[]=[]
  private _clientUseCase = inject(ClientUseCase)
  private _recepcionService = inject(RecepcionService)

  ngOnInit(): void {
    this.getAll()
  }

  getAll(){
    this._clientUseCase.getAll().subscribe(res=>{
      this.clientes= res
    })
  }

  selectClient(client: ClientModel){
    this._recepcionService.setClient(client)
  }
}
