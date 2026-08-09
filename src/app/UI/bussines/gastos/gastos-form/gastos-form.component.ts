import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { GastosUseCase } from '../../../../../domain/usecases/gastos-use-case';
import { AuthService } from '../../../services/auth.service';
import { GastosService } from '../../../services/gastos.service';
import { filter, Subscription, take } from 'rxjs';
import { UserModel } from '../../../../../domain/models/user.model';
import { GastosModel } from '../../../../../domain/models/gastos.model';

@Component({
  selector: 'app-gastos-form',
  standalone: true,
  imports: [ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './gastos-form.component.html',
  styleUrl: './gastos-form.component.scss'
})
export class GastosFormComponent implements OnInit, OnDestroy{
  private _gatosUseCase = inject(GastosUseCase)
  private _authService = inject(AuthService)
  private _gastosService = inject(GastosService)
  gastoForm = this._gastosService.gastosForm
  isEdit = this._gastosService.editable
  //usuario: UserModel|null=null
  subscription = Subscription.EMPTY
  usuarioAuth = this._authService.usuarioComputed

  ngOnInit(): void {

  }



  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }



  addGastos(){
    if(this.usuarioAuth()){
      const data: GastosModel = {
        fecha: Date.now(),
        detalle: this.gastoForm.value.detalle,
        monto: this.gastoForm.value.monto,
        obserservacion: this.gastoForm.value.observacion,
        usuario: this.usuarioAuth()!
      }
      this._gatosUseCase.addGastos(this.usuarioAuth()!.taller,data).then(()=>{
        alert('Gasto Adicionado')
      })
    }
  }
}
