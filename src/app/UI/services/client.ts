import { Observable, of } from 'rxjs';
import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientModel } from '../../../domain/models/client.model';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  editable: boolean = false
  clientForm!: FormGroup
  clientes: ClientModel[]=[]

  constructor(
    private _formBuilder: FormBuilder
  ){
    this.clientFormInit()
  }

  clientFormInit(){
    this.clientForm = this._formBuilder.group({
      carnet: ['',[Validators.required]],
      nombre: ['',[Validators.required]],
      apellidos: ['',[Validators.required]],
      celular: ['',[Validators.required]],
      //apellidoPaterno: ['',[Validators.required]],
      //apellidoMaterno: ['',[Validators.required]]
    })
  }

  editForm(client:ClientModel){
    this.clientForm.patchValue(client)
  }

  getAll(): Observable<ClientModel[]>{
    return of(this.clientes)
  }

  addItem(data: ClientModel):void{
    this.clientes.push(data)
  }

}
