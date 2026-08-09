import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ESTADOS, RecepcionModel } from '../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../domain/usecases/recepcion-use-case';
import { CommonModule } from '@angular/common';
import { Dialog } from '@angular/cdk/dialog';
import { DatosRecepcionService } from '../../../UI/services/datos-recepcion.service';
import { TablaRecepcionesComponent } from "../../tabla-recepciones/tabla-recepciones.component";
import { Subscription } from 'rxjs';
import { ReadDocumentService } from '../../../UI/services/read-document.service';
import { UserModel } from '../../../../domain/models/user.model';

@Component({
  selector: 'app-recepcion-table',
  standalone:true,
  imports: [
    CommonModule,
    TablaRecepcionesComponent
],
  templateUrl: './recepcion-table.html',
  styleUrl: './recepcion-table.scss',
})
export class RecepcionTable implements OnInit, OnDestroy {
  
  recepciones: RecepcionModel[]=[]
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _datosRecepcionServices = inject(DatosRecepcionService)
  private _readDocumentService = inject(ReadDocumentService)
  userTaller: UserModel|null=null
  subscriptionGetEstado = Subscription.EMPTY
  subscriptionGetPendiente = Subscription.EMPTY
  subscriptionGetReparado = Subscription.EMPTY
  subscriptionGetNoReparado = Subscription.EMPTY
  subscriptionGetAll = Subscription.EMPTY
  subscriptionGetAllPendiente = Subscription.EMPTY
  subscriptionGetAllNoReparado = Subscription.EMPTY
  subscriptionGetAllReparado = Subscription.EMPTY
  dataSource: RecepcionModel[] = []

  ngOnInit(): void {
    //this.getAll()
    this.getEstado()
    this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetAll.unsubscribe()
    this.subscriptionGetAllNoReparado.unsubscribe()
    this.subscriptionGetAllPendiente.unsubscribe()
    this.subscriptionGetAllReparado.unsubscribe()
    this.subscriptionGetEstado.unsubscribe()
    this.subscriptionGetNoReparado.unsubscribe()
    this.subscriptionGetPendiente.unsubscribe()
    this.subscriptionGetReparado.unsubscribe()    
  }

  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
    })
  }

  getEstado(){

    this.subscriptionGetEstado = this._datosRecepcionServices.getEstado().subscribe(estado=>{
      console.log('respuesta',estado)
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
    if(this.userTaller)
    this.subscriptionGetAll = this._recepcionUseCase.getAll(this.userTaller.taller).subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllPendiente(){
    if(this.userTaller)
    this.subscriptionGetAllPendiente = this._recepcionUseCase.getAllPendiente(this.userTaller.taller).subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllNoReparados(){
    if(this.userTaller)
    this.subscriptionGetAllNoReparado = this._recepcionUseCase.getAllNoReparados(this.userTaller.taller).subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllReparados(){
    if(this.userTaller)
      this.subscriptionGetAllReparado = this._recepcionUseCase.getAllReparados(this.userTaller.taller).subscribe(res=>{
      this.recepciones = res
    })
  }
  
}
