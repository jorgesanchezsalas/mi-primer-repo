import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserModel } from '../../../domain/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  editable: boolean = false
  userForm!: FormGroup
  constructor(private _formBuilder: FormBuilder) {
    this.userFormInit()
  }

  userFormInit(){
    this.userForm = this._formBuilder.group({
      id: ['',[Validators.required]],
      nombre: ['',[Validators.required]],
      cargo: ['',[Validators.required]],
      celular: ['',[Validators.required]],
      taller: ['',[Validators.required]]
    })
  }

  editForm(user:UserModel){
    this.userForm.patchValue(user)
  }
}
