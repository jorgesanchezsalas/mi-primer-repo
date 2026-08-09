import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  registerForm!: FormGroup
  constructor(
    private _formBuilder:FormBuilder
  ) { 
    this.registerFormInit()
  }

  registerFormInit(){
    this.registerForm = this._formBuilder.group({
      nombre: ['',[Validators.required]],
      celular: ['',[Validators.required]],
      Direccion: ['',[Validators.required]],
      taller: ['',[Validators.required]]
    })
  }
}
