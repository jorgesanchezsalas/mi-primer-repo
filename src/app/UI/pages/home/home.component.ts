import { Component, OnDestroy, OnInit } from '@angular/core';
import { RegisterComponent } from "../register/register.component";
import { UserModel } from '../../../../domain/models/user.model';
import { ReadDocumentService } from '../../services/read-document.service';
import { User } from '@angular/fire/auth';
import { AuthService } from '../../services/auth.service';
import moment from 'moment'
import { RecepcionUseCase } from '../../../../domain/usecases/recepcion-use-case';
import { EntregadosModel } from '../../../../domain/models/entregados.model';
import { MatCommonModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RegisterViewComponent } from '../../bussines/register/register-view/register-view.component';
import { LoginEmpleadoComponent } from "../login-empleado/login-empleado.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy{
  usuario:User|null = null
  subscriptionFecha = Subscription.EMPTY

  constructor(
    private _readDocumentService:ReadDocumentService,
    private _authService : AuthService,

  ){

  }

  ngOnInit(): void {
    
  }

  ngOnDestroy(): void {
    
  }


}


