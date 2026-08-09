import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ESTADOS, RecepcionModel } from '../../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { DatosRecepcionService } from '../../../services/datos-recepcion.service';
import { TrabajoTableDataComponent } from "../components/trabajo-table-data/trabajo-table-data.component";
import { filter, Subscription, take } from 'rxjs';
import { ReadDocumentService } from '../../../services/read-document.service';
import { UserModel } from '../../../../../domain/models/user.model';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-trabajos-table',
  standalone: true,
  imports: [TrabajoTableDataComponent],
  templateUrl: './trabajos-table.component.html',
  styleUrl: './trabajos-table.component.scss'
})
export class TrabajosTableComponent implements OnInit, OnDestroy{
  recepciones: RecepcionModel[]=[]
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _datosRecepcionServices = inject(DatosRecepcionService)
  private _authService = inject(AuthService)
  userTaller: string = ''
  //private _readDocumentService = inject(ReadDocumentService)
  //userTaller: UserModel|null=null
  dataSource: RecepcionModel[] = []
  subscriptionGetEstado = Subscription.EMPTY
  subscriptionGetPendiente = Subscription.EMPTY
  subscriptionGetReparado = Subscription.EMPTY
  subscriptionGetNoReparado = Subscription.EMPTY
  subscriptionGetReparacion = Subscription.EMPTY
  subscriptionGetAll = Subscription.EMPTY
  subscriptionGetAllPendiente = Subscription.EMPTY
  subscriptionGetAllNoReparado = Subscription.EMPTY
  subscriptionGetAllReparado = Subscription.EMPTY
  
  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter(usuario => usuario !== null),
      take(1)).subscribe(usuario =>{
        this.userTaller = usuario.taller
      })
    //this.getAll()
    //this.getAuth()
    this.getEstado()
    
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
/*
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
      this.getAll()
      this.getEstado()
    })
  }*/
  
    getEstado(){
  
      this.subscriptionGetEstado = this._datosRecepcionServices.getEstado().subscribe(estado=>{
        if(estado === ESTADOS.PENDIENTE){
         this.subscriptionGetPendiente = this._datosRecepcionServices.getPendientes().subscribe(res=>{
          this.dataSource = res
         })
      }
      if(estado === ESTADOS.REPARADO){
        this.subscriptionGetReparado = this._datosRecepcionServices.getReparados().subscribe(res=>{
          this.dataSource = res
          
         })
      }
      if(estado === ESTADOS.NO_REPARADO){
        this.subscriptionGetNoReparado = this._datosRecepcionServices.getNoReparados().subscribe(res=>{
          this.dataSource = res
          
         })
      }
      if(estado === ESTADOS.REPARACION){
        this.subscriptionGetReparacion = this._datosRecepcionServices.getReparacion().subscribe(res=>{
          console.log('tabla reparacion',res)
          this.dataSource = res
        })
      }
      })
    }
  
  
  
    getAll(){
      if(this.userTaller)
      this.subscriptionGetAll = this._recepcionUseCase.getAll(this.userTaller).subscribe(res=>{
        this.recepciones = res
      })
    }
  
    getAllPendiente(){
      if(this.userTaller)
      this.subscriptionGetAllPendiente = this._recepcionUseCase.getAllPendiente(this.userTaller).subscribe(res=>{
        this.recepciones = res
      })
    }
  
    getAllNoReparados(){
      if(this.userTaller)
      this.subscriptionGetAllNoReparado = this._recepcionUseCase.getAllNoReparados(this.userTaller).subscribe(res=>{
        this.recepciones = res
      })
    }
  
    getAllReparados(){
      if(this.userTaller)
      this.subscriptionGetAllReparado = this._recepcionUseCase.getAllReparados(this.userTaller).subscribe(res=>{
        this.recepciones = res
      })
    }
}
