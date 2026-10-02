import { Component, computed, effect, inject, input, OnDestroy, OnInit, signal, untracked } from '@angular/core';
import { ESTADOS, RecepcionModel } from '../../../../../../domain/models/recepcion.model';
import { CommonModule } from '@angular/common';
import { RecepcionUseCase } from '../../../../../../domain/usecases/recepcion-use-case';
import { EntregadosModel } from '../../../../../../domain/models/entregados.model';
import { AuthService } from '../../../../services/auth.service';
import { UserModel } from '../../../../../../domain/models/user.model';
import { filter, Subscription, take } from 'rxjs';
import { QuotationService } from '../../../../services/quotation.service';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ReparacionFormComponent } from '../../reparacion-form/reparacion-form.component';
import { MatPaginator, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-trabajo-table-data',
  standalone: true,
  imports: [
    CommonModule,
    MatPaginator
],
  templateUrl: './trabajo-table-data.component.html',
  styleUrl: './trabajo-table-data.component.scss'
})
export class TrabajoTableDataComponent implements OnInit, OnDestroy{

  private _recepcionUseCase = inject(RecepcionUseCase)
  private _authService = inject(AuthService)
  private _cotizacionService = inject(QuotationService)
  dataSource = input.required<RecepcionModel[]>()
  subscriptionUsuario = Subscription.EMPTY
  usuario: UserModel|null = null
  pageSize = signal<number>(5);
  pageIndex = signal<number>(0);

 constructor(private _dialog: MatDialog){
  effect(() => {
      this.dataSource(); 
      untracked(() => this.pageIndex.set(0));
    });
 }
 userTaller: UserModel|null=null


 ngOnInit(): void {
    this._authService.usuario.pipe(
      filter((usuario): usuario is UserModel => !!usuario),
      take(1)).subscribe(usuario => {
        this.userTaller = usuario
      })
    
 }
 ngOnDestroy(): void {
   this.subscriptionUsuario.unsubscribe()
 }

 paginatedData = computed(() => {
    const total = this.dataSource() ? this.dataSource().length : 0;
    const size = this.pageSize();
    
    const maxPageIndex = Math.max(0, Math.ceil(total / size) - 1);
    const validPageIndex = Math.min(this.pageIndex(), maxPageIndex);

    const startIndex = validPageIndex * size;
    return this.dataSource().slice(startIndex, startIndex + size);
  });
 

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  reparar(recepcion: RecepcionModel){
    if(this.userTaller){
      recepcion.estado = ESTADOS.REPARADO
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
    console.log({recepcion})
    recepcion.estado = ESTADOS.NO_REPARADO
    this._cotizacionService.datosRecepcion = recepcion
    if(this.userTaller)
    this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
    const dialogRef: MatDialogRef<ReparacionFormComponent> = this._dialog.open(
      ReparacionFormComponent, {
      width: '520px',
      maxWidth: '95vw',
      height: 'auto',
      maxHeight: '96vh', 
      panelClass: 'custom-responsive-dialog',
      disableClose: false
    }
    )
    dialogRef.afterClosed().subscribe((res)=>{
      if(res){

      } else {
        recepcion.estado = ESTADOS.REPARACION
        if(this.userTaller)
        this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
      }
    })
  }

  noReparadoEmpleado(recepcion:RecepcionModel){
    if(this.userTaller){
      recepcion.estado = ESTADOS.NO_REPARADO
      recepcion.estadoRepuesto = ESTADOS.NO_REPARADO_EMPLEADO
      this._cotizacionService.datosRecepcion = recepcion
      this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
      const dialogRef: MatDialogRef<ReparacionFormComponent> = this._dialog.open(
      ReparacionFormComponent, {
      width: '520px',
      maxWidth: '95vw',
      height: 'auto',
      maxHeight: '96vh', 
      panelClass: 'custom-responsive-dialog', 
      disableClose: false
    }
    )
    dialogRef.afterClosed().subscribe((res)=>{
      if(res){
        //
      } else {
        recepcion.estado = ESTADOS.REPARACION
        recepcion.estadoRepuesto = ""
    if(this.userTaller)
    this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
      }
    })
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
      salidaRepuesto: 0,
      observacionTecnica: recepcion.observacionTecnica
    }
      this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
      this._recepcionUseCase.addRecepcionEntregado(this.userTaller.taller,entregado)
    }
    

  }

  

}
