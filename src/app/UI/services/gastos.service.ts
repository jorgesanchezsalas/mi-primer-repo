import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GastosModel } from '../../../domain/models/gastos.model';

@Injectable({
  providedIn: 'root'
})
export class GastosService {
  editable: boolean = false
  gastosForm!: FormGroup
  constructor(
    private _formBuilder: FormBuilder
  ) { 
    this.gastosFormInit()
  }

  gastosFormInit(){
    this.gastosForm = this._formBuilder.group({
      detalle: ['',[Validators.required]],
      monto: ['',[Validators.required]],
      observacion: ['',[Validators.required]]
    })
  }

  editForm(gasto:GastosModel){
    this.gastosForm.patchValue(gasto)
  }
}
