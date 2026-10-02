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
  private namePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+(\s[a-zA-ZáéíóúÁÉÍÓÚñÑ]+)*$/

  constructor(
    private _formBuilder: FormBuilder
  ){
    this.clientFormInit()
  }

  clientFormInit(){
    this.clientForm = this._formBuilder.group({
      carnet: ['',[Validators.required,Validators.pattern(/^[0-9]+(-[0-9A-Z]+)?$/)]],
      nombre: ['',[Validators.required,Validators.pattern(this.namePattern)]],
      apellidos: ['',[Validators.required, Validators.pattern(this.namePattern)]],
      celular: ['',[Validators.required,Validators.pattern(/^[67][0-9]{7}$/)]],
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
