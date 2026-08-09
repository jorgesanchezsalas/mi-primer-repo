import { Component, inject } from '@angular/core';
import { MatButton } from "@angular/material/button";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../services/auth.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterComponent } from "../register/register.component";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatButton, ReactiveFormsModule, RegisterComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  /*
  authService = inject(AuthService)
  router = inject(Router)

  form = new FormGroup({
    email: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required])
  })

  onSubmit(){
    if(this.form.valid){
      const user = this.form.value
      this.authService.loginUser(user.email!,user.password!).then(res=>{
        this.router.navigate(['/home'])
      })
    }
  }

  loginGoogle(){
    this.authService.loginGoogle()
    this.router.navigate(['/home'])
  }
  */
}
