import { Component, inject, input, OnDestroy, OnInit } from '@angular/core';
import { ESTADOS, RecepcionModel } from '../../../../../../domain/models/recepcion.model';
import { CommonModule } from '@angular/common';
import { RecepcionUseCase } from '../../../../../../domain/usecases/recepcion-use-case';
import { EntregadosModel } from '../../../../../../domain/models/entregados.model';
import { AuthService } from '../../../../services/auth.service';
import { UserUseCase } from '../../../../../../domain/usecases/user-use-case';
import { ReadDocumentService } from '../../../../services/read-document.service';
import { UserModel } from '../../../../../../domain/models/user.model';
import { filter, Subscription, take } from 'rxjs';

@Component({
  selector: 'app-trabajo-table-data',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './trabajo-table-data.component.html',
  styleUrl: './trabajo-table-data.component.scss'
})
export class TrabajoTableDataComponent implements OnInit, OnDestroy{
 dataSource = input.required<RecepcionModel[]>()
 subscriptionUsuario = Subscription.EMPTY
 usuario: UserModel|null = null
 private _recepcionUseCase = inject(RecepcionUseCase)
 private _authService = inject(AuthService)
 //userTaller: string = ''
 //private _readDocumentService= inject(ReadDocumentService)
 userTaller: UserModel|null=null


 ngOnInit(): void {
    this._authService.usuario.pipe(
      filter(usuario => usuario!==null),
      take(1)).subscribe(usuario => {
        this.userTaller = usuario
      })
    //this.getAuth()
 }
 ngOnDestroy(): void {
   this.subscriptionUsuario.unsubscribe()
 }
 /*
  getAuth(){

    this.subscriptionUsuario = this._readDocumentService.getUsuarioTaller().subscribe(res=>{

      this.userTaller = res
    })
  }
*/
  reparar(recepcion: RecepcionModel){
    if(this.userTaller){
      recepcion.estado = ESTADOS.REPARADO
      //recepcion.tecnicoAsignado = this.userTaller.nombre
      if(this.userTaller)
      this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
    }
  }

  reparacion(recepcion: RecepcionModel){
    if(this.userTaller){
      recepcion.estado = ESTADOS.REPARACION
      recepcion.tecnicoAsignado = this.userTaller.nombre
      this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
    }
  }
   
  noReparado(recepcion:RecepcionModel){
    recepcion.estado = ESTADOS.NO_REPARADO
    if(this.userTaller)
    this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
  }

  noReparadoEmpleado(recepcion:RecepcionModel){
    if(this.userTaller){
      recepcion.estado = ESTADOS.NO_REPARADO
      recepcion.estadoRepuesto = ESTADOS.NO_REPARADO_EMPLEADO
      this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
    }
  }
   
  entregar(recepcion: RecepcionModel){
    if(this.userTaller){
      recepcion.estado = ESTADOS.ENTREGADO
    const entregado: EntregadosModel = {
      fecha: recepcion.fecha,
      fechaEntregado: Date.now(),
      cliente: recepcion.cliente,
      celular: recepcion.celular,
      imei: recepcion.imei,
      falla: recepcion.falla,
      tecnicoAsignado: recepcion.tecnicoAsignado,
      observaciones: recepcion.observaciones,
      estado: recepcion.estado,
      estadoRepuesto: '',
      estadoEntrega: ESTADOS.ENTREGADO,
      entrego: this.userTaller.nombre,
      repuesto: recepcion.repuesto,
      costoRepuesto: recepcion.costoRepuesto,
      manoObra: recepcion.manoObra,
      precio: recepcion.precio,
      salidaRepuesto: 0
    }
      this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
      this._recepcionUseCase.addRecepcionEntregado(this.userTaller.taller,entregado)
    }
    

  }

  

}
