import { Component, inject, Optional } from '@angular/core';
import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../../domain/models/client.model';
import { ClientService } from '../../../UI/services/client';
import { ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { ReadDocumentService } from '../../../UI/services/read-document.service';
import { UserModel } from '../../../../domain/models/user.model';
import { AuthService } from '../../../UI/services/auth.service';
import { filter, take } from 'rxjs';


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
  private _clienteService = inject(ClientService)
  private _authService = inject(AuthService)
  private _data = inject<ClientModel | null>(MAT_DIALOG_DATA, { optional: true })
  //private _readDocumentService = inject(ReadDocumentService)
  //userTaller: UserModel|null=null
  userTaller: string = ''
  isEdit = this._clienteService.editable
  private _carnetOriginal = ''
  clientForm = this._clienteService.clientForm

  constructor(){
    //this.getAuth()
    if(!this.isEdit){
      this.clientForm.reset()
    }
    this._authService.usuario.pipe(
      filter(usuario => usuario !== null),
      take(1)).subscribe(usuario => {
        if(usuario){
          this.userTaller = usuario.taller
        }
      })
  }
  /*
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
    })
  }*/
  addClient(){
    if(this.userTaller){
      const client: ClientModel = {
        carnet: this.clientForm.value.carnet,
        nombre: this.clientForm.value.nombre,
        apellidos: this.clientForm.value.apellidos,
        celular: this.clientForm.value.celular,
        fechaRegistro: Date.now()
      }
      this._clientUseCase.addClient(this.userTaller,client).then(()=>{
        alert('cliente adicionado')
        
      })
      
    }
    /*
    if(this.userTaller)
    this._clientUseCase.addClient(this.userTaller,this.clientForm.value).then(()=>{
      alert('cliente adicionado')
    })
     */
  }
}
