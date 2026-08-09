import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { DatosRecepcionService } from '../../../services/datos-recepcion.service';
import { ESTADOS } from '../../../../../domain/models/recepcion.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-recepcion-vista-trabajos',
  standalone: true,
  imports: [],
  templateUrl: './recepcion-vista-trabajos.component.html',
  styleUrl: './recepcion-vista-trabajos.component.scss'
})
export class RecepcionVistaTrabajosComponent implements OnInit, OnDestroy {
   private _recepcionUseCase = inject(RecepcionUseCase)
    private _datosRecepcionServices = inject(DatosRecepcionService)
    pendientes = 0
    reparados = 0
    noReparados = 0
    subscriptionGetPendientes = Subscription.EMPTY
    subscriptionGetNoReparado = Subscription.EMPTY
    subscriptionGetReparado = Subscription.EMPTY
  
    ngOnInit(): void{
      /*this.getAllPendiente()
      this.getAllNoReparado()
      this.getAllReparado()*/
      this.getAllEstados()
    }

    ngOnDestroy(): void {
      this.subscriptionGetNoReparado.unsubscribe()
      this.subscriptionGetPendientes.unsubscribe()
      this.subscriptionGetReparado.unsubscribe()
    }
  
    getAllEstados(){
      this.subscriptionGetPendientes = this._datosRecepcionServices.getPendientes().subscribe(res=>{
        this.pendientes = res.length
      })
      this.subscriptionGetNoReparado = this._datosRecepcionServices.getNoReparados().subscribe(res=>{
        this.noReparados = res.length
      })
      this.subscriptionGetReparado = this._datosRecepcionServices.getReparados().subscribe(res=>{
        this.reparados = res.length
      })
    }
  
    getAllPendiente(){
      console.log('Pendientes')
      this._datosRecepcionServices.estado.next(ESTADOS.PENDIENTE)
      
    }
  
    getAllNoReparado(){
      console.log('No reparados')
      this._datosRecepcionServices.estado.next(ESTADOS.NO_REPARADO)
      
      
    }
    
    getAllReparado(){
      console.log('Reparados')
      this._datosRecepcionServices.estado.next(ESTADOS.REPARADO)
      
    }
}
