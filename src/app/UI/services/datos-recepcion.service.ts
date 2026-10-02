import { inject, Injectable } from '@angular/core';
import { RecepcionUseCase } from '../../../domain/usecases/recepcion-use-case';
import { ESTADOS, RecepcionModel } from '../../../domain/models/recepcion.model';
import { BehaviorSubject, catchError, filter, map, of, take } from 'rxjs';
import { UserModel } from '../../../domain/models/user.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class DatosRecepcionService {
  pendientes= new BehaviorSubject<RecepcionModel[]>([])
  reparados= new BehaviorSubject<RecepcionModel[]>([])
  noReparados= new BehaviorSubject<RecepcionModel[]>([])
  entregados = new BehaviorSubject<RecepcionModel[]>([])
  reparacion = new BehaviorSubject<RecepcionModel[]>([])
  estado = new BehaviorSubject<string>(ESTADOS.PENDIENTE)
  private _authService = inject(AuthService)
  userTaller: string = ''

  constructor(
    private _recepcionUseCase : RecepcionUseCase
  ) {
    this._authService.usuario.pipe(
      filter((usuario): usuario is UserModel => !!usuario),
      take(1)).subscribe(usuario =>{
        this.userTaller = usuario.taller
        this.setPendientes()
        this.setNoReparados()
        this.setReparados()
        this.setEntregados()
        this.setReparacion()
      })
    
    
   }

  
  setPendientes(){
    if(this.userTaller)
    this._recepcionUseCase.getAllPendiente(this.userTaller)
    .pipe(
      map(m=>{
        return m
      }),
      catchError(error => {
        if (error.code === 'permission-denied') {
          console.error('Error de permisos en Firestore:', error.message);
          return of([]); 
        }
        throw error;
      })
  
    )
    .subscribe(res=>{
      this.pendientes.next(res)
    }
    )
    
  }

  getPendientes(){
    return this.pendientes.asObservable()
  }

  setReparados(){
    if(this.userTaller)
    this._recepcionUseCase.getAllReparados(this.userTaller).subscribe(res=>{
      this.reparados.next(res)
    })
  }

  getReparados(){
    return this.reparados.asObservable() 
  }

  setNoReparados(){
    if(this.userTaller)
    this._recepcionUseCase.getAllNoReparados(this.userTaller).subscribe(res=>{
      this.noReparados.next(res)
    })
  }

  getNoReparados(){
    return this.noReparados.asObservable()
  }

  setEntregados(){
    if(this.userTaller)
    this._recepcionUseCase.getAllEntregados(this.userTaller).subscribe(res=>{
      this.entregados.next(res)
    })
  }

  getEntregados(){
    return this.entregados.asObservable()
  }

  setReparacion(){
    if(this.userTaller)
      this._recepcionUseCase.getAllReparacion(this.userTaller).subscribe(res=>{
        this.reparacion.next(res)
    })
  }

  getReparacion(){
    return this.reparacion.asObservable()
  }

  getEstado(){
    return this.estado.asObservable()
  }
}
