import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ESTADOS, RecepcionModel } from '../../../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../../../domain/usecases/recepcion-use-case';
import { DatosRecepcionService } from '../../../../services/datos-recepcion.service';
import { RecepcionVistaTableComponent } from "../../recepcion-vista-table/recepcion-vista-table.component";
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-recepciones-table',
  standalone: true,
  imports: [RecepcionVistaTableComponent],
  templateUrl: './recepciones-table.component.html',
  styleUrl: './recepciones-table.component.scss'
})
export class RecepcionesTableComponent implements OnInit, OnDestroy{
recepciones: RecepcionModel[]=[]
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _datosRecepcionServices = inject(DatosRecepcionService)
  dataSource: RecepcionModel[] = []
  subscriptionGetEstado = Subscription.EMPTY
  subscriptionGetPendiente = Subscription.EMPTY
  subscriptionGetReparado = Subscription.EMPTY
  subscriptionGetNoReparado = Subscription.EMPTY
  subscriptionGetEntregados = Subscription.EMPTY
  subscriptionGetAll = Subscription.EMPTY
  subscriptionGetAllPendiente = Subscription.EMPTY
  subscriptionGetAllNoReparado = Subscription.EMPTY
  subscriptionGetAllReparado = Subscription.EMPTY
  subscriptionGetAllEntregados = Subscription.EMPTY

  ngOnInit(): void {
    //this.getAll()
    this.getEstado()
  }

  ngOnDestroy(): void {
   this.subscriptionGetEstado.unsubscribe()
   this.subscriptionGetNoReparado.unsubscribe()
   this.subscriptionGetPendiente.unsubscribe()
   this.subscriptionGetReparado.unsubscribe()
   this.subscriptionGetEntregados.unsubscribe()
   this.subscriptionGetAll.unsubscribe()
   this.subscriptionGetAllNoReparado.unsubscribe()
   this.subscriptionGetAllPendiente.unsubscribe()
   this.subscriptionGetAllReparado.unsubscribe()
   this.subscriptionGetAllEntregados.unsubscribe() 
  }

  getEstado(){

    this.subscriptionGetEstado = this._datosRecepcionServices.getEstado().subscribe(estado=>{
      console.log('respuesta',estado)
      if(estado === ESTADOS.ENTREGADO){
       this.subscriptionGetEntregados = this._datosRecepcionServices.getEntregados().subscribe(res=>{
        this.dataSource = res
        console.log('datos',res)
       })
      }
      if(estado === ESTADOS.PENDIENTE){
       this.subscriptionGetPendiente = this._datosRecepcionServices.getPendientes().subscribe(res=>{
        this.dataSource = res
        console.log('datos',res)
       })
    }
    if(estado === ESTADOS.REPARADO){
      this.subscriptionGetReparado = this._datosRecepcionServices.getReparados().subscribe(res=>{
        this.dataSource = res
        console.log('datos',res)
       })
    }
    if(estado === ESTADOS.NO_REPARADO){
      this.subscriptionGetNoReparado = this._datosRecepcionServices.getNoReparados().subscribe(res=>{
        this.dataSource = res
        console.log('datos',res)
       })
    }
    
    })
  }



  getAll(){
    this.subscriptionGetAll = this._recepcionUseCase.getAll().subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllPendiente(){
    this.subscriptionGetAllPendiente = this._recepcionUseCase.getAllPendiente().subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllNoReparados(){
    this.subscriptionGetAllNoReparado = this._recepcionUseCase.getAllNoReparados().subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllReparados(){
    this.subscriptionGetAllReparado = this._recepcionUseCase.getAllReparados().subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllEntregados(){
    this.subscriptionGetAllEntregados = this._recepcionUseCase.getAllEntregados().subscribe(res=>{
      this.recepciones = res
    })
  }
}
