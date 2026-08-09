import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from "@angular/forms";
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { UserUseCase } from '../../../../domain/usecases/user-use-case';
import { UserModel } from '../../../../domain/models/user.model';
import { User, user } from '@angular/fire/auth';
import { RegisterViewComponent } from "../../bussines/register/register-view/register-view.component";
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ɵInternalFormsSharedModule,
    ReactiveFormsModule,
    MatButtonModule,
    RegisterViewComponent
],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  /*
  authService = inject(AuthService)
  userUseCase = inject(UserUseCase)
  router = inject(Router)
  email:string = ''
  password: string = ''
  usuario: User|null =null
  subscriptionGetAuth = Subscription.EMPTY

  ngOnInit(): void {
    this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetAuth.unsubscribe()
  }

  form = new FormGroup({
    nombre: new FormControl('',[Validators.required])
  })

  getAuth(){
    this.subscriptionGetAuth = this.authService.getAuth().subscribe(res=>{
      this.usuario = res
    })
  }

  onSubmit(){
    alert(this.usuario)
    if(this.usuario){
      const datos = this.form.value
      const user:UserModel = {
        id: this.usuario.uid,
        nombre: datos.nombre!,
        cargo: '',
        autorizado: false
      }
      this.userUseCase.addUser(user)
      .then(()=>{
        alert('Registrado')
        this.router.navigate([''])
      })
      .catch(e=>{
        alert('error '+ e)
      })
        
      
      
    }
  }
  */
}
