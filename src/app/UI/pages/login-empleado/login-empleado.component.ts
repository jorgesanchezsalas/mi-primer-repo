import { Component, inject, OnInit } from '@angular/core';
import { EmpleadoModel, LoginEmpleadoService } from '../../services/login-empleado.service';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-empleado',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login-empleado.component.html',
  styleUrl: './login-empleado.component.scss'
})
export class LoginEmpleadoComponent implements OnInit{
  empleado: EmpleadoModel[] = []
  loginEmpleado: boolean = false
  taller: string = ''
  private _loginEmpleado = inject(LoginEmpleadoService)
  
  formEmpleado = this._loginEmpleado.formEmpleado


  ngOnInit(): void {
    this.getEmpleados()
  }

  getEmpleados(){
    this._loginEmpleado.login.subscribe(res=>{
      this.loginEmpleado = res
    })
    this._loginEmpleado.taller.subscribe(res=>{
      this.taller = res
    })
  }

  login(){
    this._loginEmpleado.getEmpleado(this.formEmpleado.value.id,this.formEmpleado.value.cargo,this.formEmpleado.value.password)
  }
}
