import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { GastosUseCase } from '../../../../../domain/usecases/gastos-use-case';
import { GastosModel } from '../../../../../domain/models/gastos.model';
import { AuthService } from '../../../services/auth.service';
import { filter, Subscription, take } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gastos-table',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './gastos-table.component.html',
  styleUrl: './gastos-table.component.scss'
})
export class GastosTableComponent implements OnInit, OnDestroy{
  private _gastosUseCase = inject(GastosUseCase)
  private _authService = inject(AuthService)
  userTaller:string = ''
  gastos: GastosModel[]=[]
  subscription = Subscription.EMPTY

  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter(usuario=>usuario!==null),
      take(1)).subscribe(res=>{
        this.userTaller = res.taller
        this.getAll()
      })
  }

  ngOnDestroy(): void {
    
  }

  getAll(){
    this.subscription = this._gastosUseCase.getAll(this.userTaller).subscribe(res=>{
      this.gastos = res
    })
  }
}
