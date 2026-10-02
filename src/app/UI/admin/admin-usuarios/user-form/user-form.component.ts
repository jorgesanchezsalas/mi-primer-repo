import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../../services/user.service';
import { UserUseCase } from '../../../../../domain/usecases/user-use-case';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { UserModel } from '../../../../../domain/models/user.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent implements OnInit{
  private _userService = inject(UserService)
  private _userUseCase = inject(UserUseCase)
  private _dialogRef = inject(MatDialogRef<UserFormComponent>);
  private _snackBar = inject(MatSnackBar)

  isEdit = this._userService.editable
  userForm = this._userService.userForm


  constructor(){

  }

  ngOnInit(): void {
    if(!this.isEdit){
      this.userForm.reset()
    }
  }

  addUser(){
    const data = this.userForm.value
    const usuario: UserModel = {
      id: data.id.toLowerCase(),
      nombre: this.capitalizarTexto(data.nombre),
      cargo: this.capitalizarTexto(data.cargo),
      celular: data.celular,
      taller: this.capitalizarTexto(data.taller)
    }
    this._userUseCase.addUser(usuario).then(()=>{
      if(this.isEdit){
        this._snackBar.open('Usuario actualizado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
      } else {
        this._snackBar.open('Usuario adicionado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
      }
    })
  }

  capitalizarTexto(texto: string): string {
  if (!texto) return '';
  return texto
    .trim()
    .toLowerCase()
    .split(/\s+/) // Divide el texto por uno o más espacios
    .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
    .join(' ')
}

 closeForm(result: boolean = false): void {
    this._dialogRef.close(result);
  }
}
