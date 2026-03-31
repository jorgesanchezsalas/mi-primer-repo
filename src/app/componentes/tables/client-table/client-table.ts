import { Component, inject, OnInit } from '@angular/core';
import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../../domain/models/client.model';
import { MatDialog } from '@angular/material/dialog';
import { ClientForm } from '../../formularios/client-form/client-form';
import { ClientService } from '../../../UI/services/client';

@Component({
  selector: 'app-client-table',
  standalone: true,
  imports: [],
  templateUrl: './client-table.html',
  styleUrl: './client-table.scss',
})
export class ClientTable implements OnInit {

  clientes: ClientModel[]=[]
  private _clientUseCase = inject(ClientUseCase)
  private _dialog = inject(MatDialog)
  private _clientService = inject(ClientService)
  ngOnInit(): void {
    this.getAll()
  }

  getAll(){
    this._clientUseCase.getAll().subscribe(res=>{
      this.clientes= res
    })
  }

  updateClient(client: ClientModel){
    this._clientService.editForm(client)
    this._clientService.formEdit = true
    this._dialog.open(ClientForm)
  }

  deleteClient(client:ClientModel){
    const confirmado = confirm(`Seguro que deseas eliminar al cliente ${client.nombre}?`)
    if(!confirmado) return

    this._clientUseCase.deleteClient(client.carnet).then(()=>{
      alert('cliente eliminado')
      this.getAll()
    })
    
  }
}
