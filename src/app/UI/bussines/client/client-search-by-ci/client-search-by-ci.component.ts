import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ClientModel } from '../../../../../domain/models/client.model';
import { ClientUseCase } from '../../../../../domain/usecases/client-use-case';
import { RecepcionService } from '../../../services/recepcion-service';
import { Subscription } from 'rxjs';
import { ReadDocumentService } from '../../../services/read-document.service';
import { UserModel } from '../../../../../domain/models/user.model';

@Component({
  selector: 'app-client-search-by-ci',
  standalone: true,
  imports: [],
  templateUrl: './client-search-by-ci.component.html',
  styleUrl: './client-search-by-ci.component.scss'
})
export class ClientSearchByCiComponent implements OnInit, OnDestroy {
    clientes: ClientModel[]=[]
    private _clientUseCase = inject(ClientUseCase)
    private _recepcionService = inject(RecepcionService)
    private _ReadDocumentService = inject(ReadDocumentService)
    userTaller: UserModel|null = null

  
    subscriptionGetAll = Subscription.EMPTY

    ngOnInit(): void {
      this.getAuth()
    }

    ngOnDestroy(): void {
      this.subscriptionGetAll.unsubscribe()
    }

    getAuth(){
    this._ReadDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
      this.getAll()
    })
  }
  
    getAll(){
      if(this.userTaller)
      this.subscriptionGetAll = this._clientUseCase.getAll(this.userTaller.taller).subscribe(res=>{
        this.clientes= res
      })
    }
  
    selectClient(client: ClientModel){
      this._recepcionService.setClient(client)
    }
}
