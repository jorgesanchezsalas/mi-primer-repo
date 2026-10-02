import { Component, inject, OnDestroy, signal } from '@angular/core';
import { Router } from "@angular/router";
import { AuthService } from '../../services/auth.service';



@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnDestroy{
  private authService = inject(AuthService)
  private router = inject(Router)
  isLoading=signal<boolean>(false)


  async login(){
    
    try {
      await this.authService.loginWithGoogle()
      this.isLoading.set(true)
      await this.router.navigate([''])
    } catch(error:any) {
      if (error?.code === 'auth/popup-closed-by-user') {
      console.log('El usuario cerró la ventana de Google.');
    } else {
      console.error('Error durante el inicio de sesión:', error);
    }
    } finally {
      this.isLoading.set(false)
    }
  }

  ngOnDestroy(): void {
    this.isLoading.set(false)
  }
 
}
