import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../../domain/models/client.model';
import { MatDialog } from '@angular/material/dialog';
import { ClientForm } from '../../formularios/client-form/client-form';
import { ClientService } from '../../../UI/services/client';
import { filter, Subscription, take } from 'rxjs';
import { UserModel } from '../../../../domain/models/user.model';
import { ReadDocumentService } from '../../../UI/services/read-document.service';
import { AuthService } from '../../../UI/services/auth.service';

@Component({
  selector: 'app-client-table:not(p)',
  standalone: true,
  imports: [],
  templateUrl: './client-table.html',
  styleUrl: './client-table.scss',
})
export class ClientTable implements OnInit, OnDestroy {
  userTaller: string =''
  clientes: ClientModel[]=[]
  private _clientUseCase = inject(ClientUseCase)
  private _dialog = inject(MatDialog)
  private _clientService = inject(ClientService)
  private _authService = inject(AuthService)
  subscriptionGetAll = Subscription.EMPTY
  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter(usuario=>usuario!=null),
      take(1)).subscribe(usuario=>{
        this.userTaller = usuario.taller
      })
  }

  ngOnDestroy(): void {
    this.subscriptionGetAll.unsubscribe()
  }

  getAll(){
    if(this.userTaller)
    this.subscriptionGetAll = this._clientUseCase.getAll(this.userTaller).subscribe(res=>{
      this.clientes= res
    })
  }

  updateClient(client: ClientModel){
    this._clientService.editForm(client)
    this._clientService.editable = true
    this._dialog.open(ClientForm)
  }

  deleteClient(client:ClientModel){
    const confirmado = confirm(`Seguro que deseas eliminar al cliente ${client.nombre}?`)
    if(!confirmado) return
    if(this.userTaller)
    this._clientUseCase.deleteClient(this.userTaller,client.carnet).then(()=>{
      alert('cliente eliminado')
      this.getAll()
    })
    
  }
}
