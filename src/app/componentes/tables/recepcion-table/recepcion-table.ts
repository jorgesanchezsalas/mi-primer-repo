import { Component, inject, OnInit } from '@angular/core';
import { ESTADOS, RecepcionModel } from '../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../domain/usecases/recepcion-use-case';
import { CommonModule } from '@angular/common';
import { Dialog } from '@angular/cdk/dialog';
import { DatosRecepcionService } from '../../../UI/services/datos-recepcion.service';
import { TablaRecepcionesComponent } from "../../tabla-recepciones/tabla-recepciones.component";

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
export class RecepcionTable implements OnInit {
  
  recepciones: RecepcionModel[]=[]
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _datosRecepcionServices = inject(DatosRecepcionService)
  dataSource: RecepcionModel[] = []

  ngOnInit(): void {
    //this.getAll()
    this.getEstado()
  }

  getEstado(){

    this._datosRecepcionServices.getEstado().subscribe(estado=>{
      console.log('respuesta',estado)
      if(estado === ESTADOS.PENDIENTE){
       this._datosRecepcionServices.getPendientes().subscribe(res=>{
        this.dataSource = res
        console.log('datos',res)
       })
    }
    if(estado === ESTADOS.REPARADO){
      this._datosRecepcionServices.getReparados().subscribe(res=>{
        this.dataSource = res
        console.log('datos',res)
       })
    }
    if(estado === ESTADOS.NO_REPARADO){
      this._datosRecepcionServices.getNoReparados().subscribe(res=>{
        this.dataSource = res
        console.log('datos',res)
       })
    }
    })
  }



  getAll(){
    this._recepcionUseCase.getAll().subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllPendiente(){
    this._recepcionUseCase.getAllPendiente().subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllNoReparados(){
    this._recepcionUseCase.getAllNoReparados().subscribe(res=>{
      this.recepciones = res
    })
  }

  getAllReparados(){
    this._recepcionUseCase.getAllReparados().subscribe(res=>{
      this.recepciones = res
    })
  }

  


  
}
