import { Component, input, OnDestroy, OnInit, output, signal, WritableSignal } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { AuthService } from '../../../services/auth.service';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { filter, Subject, Subscription, take, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ESTADOS, RecepcionModel } from '../../../../../domain/models/recepcion.model';
import { EntregadosModel } from '../../../../../domain/models/entregados.model';
import { UserModel } from '../../../../../domain/models/user.model';
import moment from 'moment';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-caja-table',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule, MatPaginator],
  templateUrl: './caja-table.component.html',
  styleUrl: './caja-table.component.scss'
})
export class CajaTableComponent implements OnInit, OnDestroy{
  userTaller: UserModel| null = null
  gananciaDiaActual = 0
  subscriptionGetAll = Subscription.EMPTY 
  private destroy$ = new Subject<void>();
  cajaMetricasChange = output<{reparados: number,noReparados: number, ganaciaDia: number}>()
  private contadoresLocales = {
    reparados: 0,
    noReparados: 0,
    gananciaDia: 0
  };
  constructor(
    private _authService: AuthService,
    private _recepcionUseCase: RecepcionUseCase
  ){}
  displayedColumns: string[] = ['fecha','cliente','celular','falla','observaciones','observacionTecnica','estado','precio','entregar',];
  dataSource = new MatTableDataSource();

  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter((usuario): usuario is UserModel => !!usuario),
      take(1),
    ).subscribe((usuario)=>{
      this.userTaller = usuario
      this.escucharDatosDiaHoy()
      this.getAll()
      
    })
  }

  ngOnDestroy(): void {
      this.subscriptionGetAll.unsubscribe()
      this.destroy$.next();
    this.destroy$.complete();
  }

  getAll(){
    this.subscriptionGetAll.unsubscribe()

    if(this.userTaller){
      this.subscriptionGetAll = this._recepcionUseCase.getAllByEntrega(this.userTaller.taller).subscribe(res=>{
      if(res){
        this.dataSource.data = res
        //const reparados = res.filter(data=>data.estado === ESTADOS.REPARADO).length
        this.contadoresLocales.reparados = res.filter(data=>data.estado === ESTADOS.REPARADO).length
        //const noReparados = res.filter(data=>data.estado === ESTADOS.NO_REPARADO).length
        this.contadoresLocales.noReparados = res.filter(data=>data.estado === ESTADOS.NO_REPARADO).length
        console.log('-->',res)
        this.configurarFiltroPersonalizado()
      }
    })
    }
  }

  escucharDatosDiaHoy() {
      if (!this.userTaller) return;
  
      const inicioHoy = moment().startOf('day').valueOf();
      const finHoy = moment().endOf('day').valueOf();
  
      this._recepcionUseCase
        .getAllEntregadosEntreFecha(this.userTaller.taller, inicioHoy, finHoy)
        .pipe(takeUntil(this.destroy$))
        .subscribe((res) => {
          const reparadosHoy = res.filter(
          (item) => item.estadoEntrega === ESTADOS.REPARADO
        ).length;

        const noReparadosHoy = res.filter(
          (item) => item.estadoEntrega === ESTADOS.NO_REPARADO
        ).length;

          const ingresosCaja = res.reduce((total, item)=>total + (Number(item.precio) || 0),0)
  
          const perdidasPorRepuesto = res.reduce((total,item)=>total + (Number(item.salidaRepuesto)|| 0),0)
  
          const costoRepuestosExitosos = res.reduce((total,item)=>{
            if(item.estadoEntrega === ESTADOS.REPARADO){
              return total + (Number(item.costoRepuesto)||0)
            }
            return total
          },0)
  
          //this.totalEquiposDia = res.length;
          //this.gananciaDiaActual = res.reduce((total, item) => total + (Number(item.precio) || 0), 0);
          //this.gananciaDiaActual = ingresosCaja - perdidasPorRepuesto - costoRepuestosExitosos
          const gananciaDiaActual = ingresosCaja - perdidasPorRepuesto - costoRepuestosExitosos;

          this.cajaMetricasChange.emit({
            reparados: reparadosHoy,
            noReparados: noReparadosHoy,
            ganaciaDia: gananciaDiaActual
          })
        });
    }

  entregar(recepcion: RecepcionModel){
      
      if(this.userTaller){
        let estadoReparacion = ''
        let salidaRepuesto = 0
        if(recepcion.estado === ESTADOS.NO_REPARADO){
          recepcion.manoObra = 0
          recepcion.precio = 0
          estadoReparacion = ESTADOS.NO_REPARADO
          if(recepcion.estadoRepuesto === ESTADOS.NO_REPARADO_EMPLEADO){  
            salidaRepuesto = recepcion.costoRepuesto
          } else {
            recepcion.costoRepuesto = 0
          }
        } else {
          estadoReparacion = ESTADOS.REPARADO
        }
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
        estadoRepuesto: recepcion.estadoRepuesto,
        estadoEntrega: estadoReparacion,
        entrego: this.userTaller.nombre,
        repuesto: recepcion.repuesto,
        costoRepuesto: recepcion.costoRepuesto,
        manoObra: recepcion.manoObra,
        salidaRepuesto: salidaRepuesto,
        precio: recepcion.precio,
        observacionTecnica: recepcion.observacionTecnica
      }
        this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
        this._recepcionUseCase.addRecepcionEntregado(this.userTaller.taller,entregado)
      }

  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  private configurarFiltroPersonalizado() {
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      const nombreCompleto =
        `${data.cliente.nombre} ${data.cliente.apellidos}`.toLowerCase();
      const carnet = (data.cliente.carnet || '').toLowerCase();
      const celular = (data.cliente.celular || '').toLowerCase();
      const falla = (data.falla || '').toLowerCase();

      
      const modelo = (data.celular.modelo || '').toLowerCase();

       
      const observaciones = (data.observaciones || '').toLowerCase()

      const observacionTecnica = (data.observacionTecnica || '').toLowerCase()
      
      const estado = (data.estado || '').toLowerCase()

      
      const precio = data.precio ? data.precio.toString() : '';

      let fechaFormateada = '';
      if (data.fecha) {
        fechaFormateada = new Date(data.fecha)
          .toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
          .toLowerCase();
      }

      const dataStr = `${nombreCompleto} ${carnet} ${celular} ${falla} ${modelo} ${observaciones} ${observacionTecnica} ${estado} ${precio} ${fechaFormateada}`;
      return dataStr.includes(filter);
    };
  }
}
