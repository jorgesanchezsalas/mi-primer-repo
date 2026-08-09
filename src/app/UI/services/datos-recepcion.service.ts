import { inject, Injectable } from '@angular/core';
import { RecepcionUseCase } from '../../../domain/usecases/recepcion-use-case';
import { ESTADOS, RecepcionModel } from '../../../domain/models/recepcion.model';
import { BehaviorSubject, catchError, filter, map, of, take } from 'rxjs';
import { User } from '@angular/fire/auth';
import { ReadDocumentService } from './read-document.service';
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
  private _readDocumentService = inject(ReadDocumentService)
  private _authService = inject(AuthService)
  userTaller: string = ''
  //userTaller: UserModel|null=null
  



  constructor(

    private _recepcionUseCase : RecepcionUseCase
  ) {
    //this.getAuth()
    this._authService.usuario.pipe(
      filter(usuario => usuario !== null),
      take(1)).subscribe(usuario =>{
        this.userTaller = usuario.taller
        this.setPendientes()
        this.setNoReparados()
        this.setReparados()
        this.setEntregados()
        this.setReparacion()
      })
    
    
   }
   /*
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      console.log('getAuth---',res)
      this.userTaller = res
      this.setPendientes()
      this.setNoReparados()
      this.setReparados()
      this.setEntregados()
    })
  }
*/
  setPendientes(){
    console.log('UserTaller',this.userTaller)
    if(this.userTaller)
    this._recepcionUseCase.getAllPendiente(this.userTaller)
    .pipe(
      map(m=>{
        console.log('m',m)
        return m
      }),
      catchError(error => {
        // Capturamos el error aquí
        console.log('fire',error)
        if (error.code === 'permission-denied') {
          console.error('Error de permisos en Firestore:', error.message);
          // Manejar el error, por ejemplo, devolviendo un array vacío
          return of([]); 
        }
        // Re-lanzar el error si es otro tipo
        throw error;
      })
  
    )
    .subscribe(res=>{
      console.log('pendiente---',res)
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

  

  getEntregados(){
    return this.entregados.asObservable()
  }

  setEntregados(){
    if(this.userTaller)
    this._recepcionUseCase.getAllEntregados(this.userTaller).subscribe(res=>{
      this.entregados.next(res)
    })
  }

  getReparacion(){
    return this.reparacion.asObservable()
  }

  setReparacion(){
    if(this.userTaller)
      this._recepcionUseCase.getAllReparacion(this.userTaller).subscribe(res=>{
        this.reparacion.next(res)
    })
  }

  getEstado(){
    return this.estado.asObservable()
  }
}
