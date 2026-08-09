import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { GastosUseCase } from '../../../../domain/usecases/gastos-use-case';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';
import { UserModel } from '../../../../domain/models/user.model';
import { GastosModel } from '../../../../domain/models/gastos.model';
import { GastosViewComponent } from "../../bussines/gastos/gastos-view/gastos-view.component";
import { TrabajosViewComponent } from '../../bussines/trabajos/trabajos-view/trabajos-view.component';

@Component({
  selector: 'app-gastos-page',
  standalone: true,
  imports: [//GastosViewComponent
  ],
  templateUrl: './gastos-page.component.html',
  styleUrl: './gastos-page.component.scss'
})
export class GastosPageComponent implements OnInit, OnDestroy{
  private _gastosUseCase = inject(GastosUseCase)
  private _authService = inject(AuthService)
  subscriptionTaller = Subscription.EMPTY
  usuario:UserModel|null = null
  ngOnInit(): void {
    this.getTaller()
  }

  ngOnDestroy(): void {
    this.subscriptionTaller.unsubscribe()
  }

  getTaller(){
   this.subscriptionTaller =  this._authService.usuario.subscribe(res=>{
    this.usuario = res
    })
  }


  addGasto(){
    
    if(this.usuario){
      const data:GastosModel = {
      fecha: Date.now(),
      detalle: 'Compra de pan',
      monto: 10,
      obserservacion: '',
      usuario: this.usuario
    }
      this._gastosUseCase.addGastos(this.usuario.taller,data).then(()=>{
        alert('Gasto Adicionado')
      })
    }
  }
}
