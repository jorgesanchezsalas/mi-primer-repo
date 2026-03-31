import { Component, inject } from '@angular/core';
import { RecepcionService } from '../../UI/services/recepcion-service';
import { RecepcionUseCase } from '../../../domain/usecases/recepcion-use-case';
import { DatosRecepcionService } from '../../UI/services/datos-recepcion.service';
import { ESTADOS } from '../../../domain/models/recepcion.model';

@Component({
  selector: 'app-trabajos',
  standalone: true,
  imports: [],
  templateUrl: './trabajos.component.html',
  styleUrl: './trabajos.component.scss'
})
export class TrabajosComponent {
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _datosRecepcionServices = inject(DatosRecepcionService)
  pendientes = 0
  reparados = 0
  noReparados = 0

  ngOnInit(): void{
    /*this.getAllPendiente()
    this.getAllNoReparado()
    this.getAllReparado()*/
    this.getAllEstados()
  }

  getAllEstados(){
    this._datosRecepcionServices.getPendientes().subscribe(res=>{
      this.pendientes = res.length
    })
    this._datosRecepcionServices.getNoReparados().subscribe(res=>{
      this.noReparados = res.length
    })
    this._datosRecepcionServices.getReparados().subscribe(res=>{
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
