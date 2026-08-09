import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../../services/user.service';
import { UserUseCase } from '../../../../../domain/usecases/user-use-case';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';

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
    console.log(this.userForm.value)
    this._userUseCase.addUser(this.userForm.value).then(()=>{
      alert('Empleado adicionado')
    })
  }
}
