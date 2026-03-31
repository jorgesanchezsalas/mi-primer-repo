import { Component, inject, Optional } from '@angular/core';
import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../../domain/models/client.model';
import { ClientService } from '../../../UI/services/client';
import { ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';


@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './client-form.html',
  styleUrl: './client-form.scss',
})
export class ClientForm {
  
  private _clientUseCase = inject(ClientUseCase)
  public _clienteService = inject(ClientService)
  private _data = inject<ClientModel | null>(MAT_DIALOG_DATA, { optional: true })
  isEdit = false
  private _carnetOriginal = ''
  clientForm = this._clienteService.clientForm

  constructor(){
    this._clienteService.clientFormInit()
    if(this._data){
      this.isEdit = true
      this._carnetOriginal = this._data.carnet
      this.clientForm.patchValue(this._data)
    }
  }

  addClient(){
    this._clientUseCase.addClient(this.clientForm.value).then(()=>{
      alert('cliente adicionado')
    })
  }

  updateClient(){
    this._clientUseCase.updateClient(this._carnetOriginal,this.clientForm.value).then(()=>{
      alert('cliente actualizado')
    })
  }
}
