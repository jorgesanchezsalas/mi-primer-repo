import { Component, OnDestroy, OnInit } from '@angular/core';
import { ReadDocumentService } from '../../services/read-document.service';
import { User } from '@angular/fire/auth';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';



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


