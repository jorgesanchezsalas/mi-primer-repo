import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserModel } from '../../../domain/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  editable: boolean = false;
  userForm!: FormGroup;
  constructor(private _formBuilder: FormBuilder) {
    this.userFormInit();
  }

  userFormInit() {
    this.userForm = this._formBuilder.group({
      id: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          ),
        ],
      ],
      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/),
        ],
      ],
      cargo: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(30),
          Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/),
        ],
      ],
      celular: ['', [Validators.required, Validators.pattern(/^[67]\d{7}$/)]],
      taller: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(40),
          Validators.pattern(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s\-_]+$/),
        ],
      ],
    });
  }

  editForm(user: UserModel) {
    this.userForm.patchValue(user);
  }
}
