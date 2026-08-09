import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';

import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../../domain/models/client.model';
import { RecepcionService } from '../../../UI/services/recepcion-service';
import { MatDialogModule } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { UserModel } from '../../../../domain/models/user.model';
import { ReadDocumentService } from '../../../UI/services/read-document.service';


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
export class ClientSearchTable implements OnInit, OnDestroy{
  userTaller: UserModel|null=null
  clientes: ClientModel[]=[]
  subscriptionGetAllClient = Subscription.EMPTY
  private _clientUseCase = inject(ClientUseCase)
  private _recepcionService = inject(RecepcionService)
  private _readDocumentService = inject(ReadDocumentService) 

  ngOnInit(): void {
    this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetAllClient.unsubscribe()
  }

  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
      this.getAll()
    })
  }

  getAll(){
    if(this.userTaller)
    this.subscriptionGetAllClient = this._clientUseCase.getAll(this.userTaller.taller).subscribe(res=>{
      this.clientes= res
    })
  }

  selectClient(client: ClientModel){
    this._recepcionService.setClient(client)
  }
}
