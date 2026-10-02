import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Auth, user } from '@angular/fire/auth';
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
  private _auth = inject(Auth)
  
  

  usuarioComputed = this.authService.usuarioComputed
  googleUser = signal<{photoURL?:string;displayName?:string}|null>(null)
  isMenuOpen:boolean = false;
  
  ngOnInit(): void {
    user(this._auth).subscribe(fbUser => {
      if (fbUser) {
        this.googleUser.set({
          photoURL: fbUser.photoURL || undefined,
          displayName: fbUser.displayName || undefined
        });
      } else {
        this.googleUser.set(null);
      }
    });

    this.authService.getUsuario()
    this.authService.usuario.subscribe(res=>{
      if(res)
      this._datosService.getAll(res.taller)
    })
    
  }
  
  login(){
    this.authService.loginWithGoogle().catch(err => console.error(err))
  }

  logOut(){
    this.authService.logOut().then(()=>{
      this.router.navigate(['/login'])
    })
  }

  

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    if(this.isMenuOpen){
      this.isMenuOpen = false;
    }
  }  

}
