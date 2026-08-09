import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { UserUseCase } from '../../../../../domain/usecases/user-use-case';
import { RegisterService } from '../../../services/register.service';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { User } from '@angular/fire/auth';
import { UserModel } from '../../../../../domain/models/user.model';
import { Subscription } from 'rxjs';
import { ReadDocumentService } from '../../../services/read-document.service';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.scss'
})
export class RegisterFormComponent implements OnInit, OnDestroy{
  private _userUseCase = inject(UserUseCase)
  private _registerService = inject(RegisterService)
  private _authService = inject(AuthService)
  
  email = ''
  usuario: User|null=null
  registerForm = this._registerService.registerForm
  subscriptionGetAuth = Subscription.EMPTY
  
  ngOnInit(): void {
    this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetAuth.unsubscribe()
  }

  getAuth(){
    this.subscriptionGetAuth = this._authService.usuario.subscribe(res=>{
      //this.usuario = res
      console.log(res)
    })
  }

  addSolicitud(){
    if(this.usuario){
      const datos = this.registerForm.value
      if(this.usuario.email){
        this.email = this.usuario.email
      }
      const user: UserModel = {
        id: this.email,
        nombre: datos.nombre,
        celular: datos.celular,       
        cargo: '',
        taller: datos.taller
      }
      
      this._userUseCase.addSolicitud(user).then(()=>{
      alert('Registrado')
      })
      .catch(e=>{
        alert('error'+ e)
      })
    }
    
  }
}
