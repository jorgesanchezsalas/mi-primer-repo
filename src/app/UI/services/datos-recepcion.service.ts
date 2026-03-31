import { inject, Injectable } from '@angular/core';
import { RecepcionUseCase } from '../../../domain/usecases/recepcion-use-case';
import { ESTADOS, RecepcionModel } from '../../../domain/models/recepcion.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DatosRecepcionService {
  pendientes= new BehaviorSubject<RecepcionModel[]>([])
  reparados= new BehaviorSubject<RecepcionModel[]>([])
  noReparados= new BehaviorSubject<RecepcionModel[]>([])
  estado = new BehaviorSubject<string>(ESTADOS.PENDIENTE)
  



  constructor(

    private _recepcionUseCase : RecepcionUseCase
  ) {
    this.setPendientes()
    this.setReparados()
    this.setNoReparados()
   }

  setPendientes(){
    this._recepcionUseCase.getAllPendiente().subscribe(res=>{
      this.pendientes.next(res)
      console.log('datos Pendientes',res)
    }
    )
    
  }

  getPendientes(){
    return this.pendientes.asObservable()
  }

  setReparados(){
    this._recepcionUseCase.getAllReparados().subscribe(res=>{
      this.reparados.next(res)
      console.log('datos Reparados',res)
    })

    
  }

  getReparados(){
    return this.reparados.asObservable() 
  }

  setNoReparados(){
    this._recepcionUseCase.getAllNoReparados().subscribe(res=>{
      this.noReparados.next(res)
      console.log('datos No Reparados', res)
    })

    
  }

  getNoReparados(){
    return this.noReparados.asObservable()
  }

  getEstado(){
    return this.estado.asObservable()
  }
}
