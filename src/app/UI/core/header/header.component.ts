import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, Signal, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Auth, User } from '@angular/fire/auth';
import { AuthUseCase } from '../../../../domain/usecases/auth-use-case';
import { AuthModel } from '../../../../domain/models/auth.model';
import { Recepcion } from '../../pages/recepcion/recepcion';
import { DatosRecepcionService } from '../../services/datos-recepcion.service';
import { Subscription } from 'rxjs';
import { ReadDocumentService } from '../../services/read-document.service';
import { A11yModule } from "@angular/cdk/a11y";
import { DatosService } from '../../services/datos.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    A11yModule
],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit/*, OnDestroy*/{
  private authService = inject(AuthService)
  private router = inject(Router)
  private _datosService = inject(DatosService)
  
  //usuario = this.authService.usuario

  usuarioComputed = this.authService.usuarioComputed
  
  ngOnInit(): void {
    this.authService.getUsuario()
    this.authService.usuario.subscribe(res=>{
      console.log('usuario',res)
      if(res)
      this._datosService.getAll(res.taller)
    })
    
  }
  
  login(){
    this.authService.loginWithGoogle().catch(err => console.error(err))
  }

  logOut(){
    this.authService.logOut().then(()=>{
      this.router.navigate([''])
    })
  }

  isMenuOpen:boolean = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    if(this.isMenuOpen){
      this.isMenuOpen = false;
    }
  }
  /*
  private _authService = inject(AuthService)
  private _router = inject(Router)
  private _readDocumentService = inject(ReadDocumentService)
  private _datosRecepcionService = inject(DatosRecepcionService)
  private _authUseCase = inject(AuthUseCase)
  subscriptionGetAuth = Subscription.EMPTY
  user : User|null = null

  isLogin =this._authService.isLogin
  isAdmin = false
  isTecnico = false
  isSecretaria = false


    ngOnInit(): void {
      this.getAuth()
      this.getAdmin()
      //his.setTrabajos()
    }
    ngOnDestroy(): void {
      this.subscriptionGetAuth.unsubscribe() 
    }

  login(){
    this._authService.loginGoogle()
  }

  logOut(){
    this._router.navigate([''])
    this._authService.logOut().subscribe({
      next: () => {
        console.log('Sesión cerrada');
        this._router.navigate(['']);
      }
    })
  }

  setTrabajos(){
    if(this.isTecnico || this.isAdmin){
      this._datosRecepcionService.setPendientes()
      this._datosRecepcionService.setNoReparados()
      this._datosRecepcionService.setReparados()
    }
  }

  getAdmin(){
    this._readDocumentService.getAdmin().subscribe(res=>{
      this.isAdmin = res
    })
    this._readDocumentService.getSecretaria().subscribe(res=>{
      this.isSecretaria = res
    })
    this._readDocumentService.getTecnico().subscribe(res=>{
      this.isTecnico = res
    })

    console.log(this.isSecretaria)
  }


  getAuth(){
    this.subscriptionGetAuth = this._authUseCase.getAuth().subscribe(res=>{
      this.user = res
      
    })

  }
*/  
  
  

  

}
