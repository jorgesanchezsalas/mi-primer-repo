import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { DatosRecepcionService } from '../../../services/datos-recepcion.service';
import { ESTADOS } from '../../../../../domain/models/recepcion.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-trabajos-estados',
  standalone: true,
  imports: [],
  templateUrl: './trabajos-estados.component.html',
  styleUrl: './trabajos-estados.component.scss'
})
export class TrabajosEstadosComponent implements OnInit, OnDestroy{
      private _datosRecepcionServices = inject(DatosRecepcionService)
      filtroActivo: string = '';
      subscriptionPendientes = Subscription.EMPTY
      subcriptionNoReparados = Subscription.EMPTY
      subcriptionReparados = Subscription.EMPTY
      subcriptionReparacion = Subscription.EMPTY
      pendientes = 0
      reparados = 0
      noReparados = 0
      reparacion = 0
    
      ngOnInit(): void{
        this.getAllEstados()
      }
      ngOnDestroy(): void {
        this.subscriptionPendientes.unsubscribe()
        this.subcriptionNoReparados.unsubscribe()
        this.subcriptionReparados.unsubscribe()
        this.subcriptionReparacion.unsubscribe()
      }
    
      getAllEstados(){
        this.subscriptionPendientes = this._datosRecepcionServices.getPendientes().subscribe(res=>{
          this.pendientes = res.length
        })
        this.subcriptionNoReparados= this._datosRecepcionServices.getNoReparados().subscribe(res=>{
          this.noReparados = res.length
        })
        this.subcriptionReparados = this._datosRecepcionServices.getReparados().subscribe(res=>{
          this.reparados = res.length
        })
        this.subcriptionReparacion = this._datosRecepcionServices.getReparacion().subscribe(res=>{
          this.reparacion = res.length
        })
      }
    
      getAllPendiente(){
        this.filtroActivo = 'pendiente'
        this._datosRecepcionServices.estado.next(ESTADOS.PENDIENTE)
        
      }
    
      getAllNoReparado(){
        this.filtroActivo = 'noReparado'
        this._datosRecepcionServices.estado.next(ESTADOS.NO_REPARADO)
        
        
      }
      
      getAllReparado(){
        this.filtroActivo = 'reparado'
        this._datosRecepcionServices.estado.next(ESTADOS.REPARADO)
        
      }

      getAllReparacion(){
        this.filtroActivo = 'reparacion'
        this._datosRecepcionServices.estado.next(ESTADOS.REPARACION)
      }
}
