import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Auth, User } from '@angular/fire/auth';
import { AuthUseCase } from '../../../../domain/usecases/auth-use-case';
import { AuthModel } from '../../../../domain/models/auth.model';
import { Recepcion } from '../../pages/recepcion/recepcion';
import { DatosRecepcionService } from '../../services/datos-recepcion.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit{

  mostrarCar = ''
  mostrarNombre= ''
  user : User|null = null
  private _authService = inject(AuthService)
  private _datosRecepcionServices = inject(DatosRecepcionService)
  ngOnInit(): void {
    this.getAuth()
    this.getCargo()
    this._datosRecepcionServices.setPendientes()
    this._datosRecepcionServices.setNoReparados()
    this._datosRecepcionServices.setReparados()
  }

  getAuth(){
    this._authService.getAuth().subscribe(res=>{
      this.user= res
      if(this.user)
      this.readDocument(this.user?.uid)
    })
  }

  login(){
    this._authService.login()
  }

  logout(){
    this._authService.logout()
  }

  readDocument(id: string){
    this._authService.getCargo().subscribe(res=>{
        console.log(res)
    })
  }

  getCargo(){
    this._authService.getCargo().subscribe(res=>{
        this.mostrarCar = res.cargo
        this.mostrarNombre = res.nombre
    })
  }

  

}
