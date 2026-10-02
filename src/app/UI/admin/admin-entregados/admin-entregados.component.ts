import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ESTADOS } from '../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../domain/usecases/recepcion-use-case';
import { EntregadosModel } from '../../../../domain/models/entregados.model';
import { filter, Subject, Subscription, take, takeUntil } from 'rxjs';
import moment from 'moment';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserModel } from '../../../../domain/models/user.model';
import { AuthService } from '../../services/auth.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-admin-entregados',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatPaginator
],
  templateUrl: './admin-entregados.component.html',
  styleUrl: './admin-entregados.component.scss',
})
export class AdminEntregadosComponent implements OnInit, OnDestroy {
  private _authService = inject(AuthService);
  private destroy$ = new Subject<void>();
  entregadoDia: EntregadosModel[] = [];
  entregadosMes: EntregadosModel[] = [];
  subscriptionGetAllEntregados = Subscription.EMPTY;
  subscriptionGetEntregados = Subscription.EMPTY;
  subcriptionForm = Subscription.EMPTY
  userTaller: UserModel | null = null;

  // Datos del día en tiempo real
  totalEquiposDia: number = 0;
  gananciaDiaActual: number = 0;

  // datos de rango para filtro
  totalEquiposRango: number = 0;
  gananciaRangoFiltrado: number = 0;

  fechaInicio!: number
  fechaFin!: number

  formDateStar = new FormGroup({
    fechaInicio: new FormControl(moment().format('YYYY-MM-DD')),
    fechaFin: new FormControl(moment().format('YYYY-MM-DD')),
  });


  displayedColumns: string[] = [
    
    'fechaEntrega',
    'fechaRecepcion',
    'cliente',
    'celular',
    'falla',
    'tecnicoAsignado',
    'observaciones',
    'observacionTecnica',
    'estado',
    'entrego',
    'costoRepuesto',
    'manoObra',
    'precio',
  ];
  dataSource = new MatTableDataSource();
private rangoSubscription?: Subscription;
  constructor(private _recepcionUseCase: RecepcionUseCase) {}

  ngOnInit(): void {
    this._authService.usuario
      .pipe(
        filter((usuario): usuario is UserModel => !!usuario),
        take(1),
      )
      .subscribe((usuario) => {
        this.userTaller = usuario;
        this.escucharDatosDiaHoy()

        this.fechaInicio = moment().startOf('day').valueOf();
        this.fechaFin = moment().endOf('day').valueOf();

        this.configurarFiltroFechasReactivo()
        this.obtenerDatosTablaPorRango()
        this.configurarFiltroPersonalizado()
      });
  }

  ngOnDestroy(): void {
    this.subscriptionGetAllEntregados.unsubscribe();
    this.subscriptionGetEntregados.unsubscribe();
    this.subcriptionForm.unsubscribe()
    this.destroy$.next();
    this.destroy$.complete();
    if (this.rangoSubscription) {
    this.rangoSubscription.unsubscribe();
  }
  }

escucharDatosDiaHoy() {
    if (!this.userTaller) return;

    const inicioHoy = moment().startOf('day').valueOf();
    const finHoy = moment().endOf('day').valueOf();

    this._recepcionUseCase
      .getAllEntregadosEntreFecha(this.userTaller.taller, inicioHoy, finHoy)
      .pipe(takeUntil(this.destroy$)) // Permanece vivo hasta cerrar la pantalla
      .subscribe((res) => {

        const ingresosCaja = res.reduce((total, item)=>total + (Number(item.precio) || 0),0)

        const perdidasPorRepuesto = res.reduce((total,item)=>total + (Number(item.salidaRepuesto)|| 0),0)

        const costoRepuestosExitosos = res.reduce((total,item)=>{
          if(item.estadoEntrega === ESTADOS.REPARADO){
            return total + (Number(item.costoRepuesto)||0)
          }
          return total
        },0)

        this.totalEquiposDia = res.length;
        //this.gananciaDiaActual = res.reduce((total, item) => total + (Number(item.precio) || 0), 0);
        this.gananciaDiaActual = ingresosCaja - perdidasPorRepuesto - costoRepuestosExitosos
      });
  }


  obtenerDatosTablaPorRango() {
    if (!this.userTaller) return;

    if (this.rangoSubscription) {
    this.rangoSubscription.unsubscribe();
  }

    this.dataSource.data = [];
    
    this._recepcionUseCase
      .getAllEntregadosEntreFecha(this.userTaller.taller, this.fechaInicio, this.fechaFin)
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        this.dataSource.data = res;

        const ingresosCaja = res.reduce((total, item)=>total + (Number(item.precio) || 0),0)

        const perdidasPorRepuesto = res.reduce((total,item)=>total + (Number(item.salidaRepuesto)|| 0),0)

        const costoRepuestosExitosos = res.reduce((total,item)=>{
          if(item.estadoEntrega === ESTADOS.REPARADO){
            return total + (Number(item.costoRepuesto)||0)
          }
          return total
        },0)

        this.totalEquiposRango = res.length;
        this.gananciaRangoFiltrado = ingresosCaja - perdidasPorRepuesto - costoRepuestosExitosos;


      });
  }

  configurarFiltroFechasReactivo() {
    this.formDateStar.valueChanges
      .pipe(
        filter(({ fechaInicio, fechaFin }) => !!fechaInicio && !!fechaFin),
        takeUntil(this.destroy$)
      )
      .subscribe(({ fechaInicio, fechaFin }) => {
        this.fechaInicio = moment(fechaInicio).startOf('day').valueOf();
        this.fechaFin = moment(fechaFin).endOf('day').valueOf();
        this.obtenerDatosTablaPorRango();
      });
  }

  getAllEntreEntregados() {
    if (!this.userTaller) return;

    this.dataSource.data = [];
    this._recepcionUseCase
      .getAllEntregadosEntreFecha(this.userTaller.taller, this.fechaInicio, this.fechaFin)
      .pipe(takeUntil(this.destroy$)) // Nos desascribimos si el componente se destruye antes de terminar la petición
      .subscribe((res) => {
        this.dataSource.data = res;
      });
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

      const observacionTecnica = (data.observacioTecnica || '').toLowerCase()

      const estado = (data.estado || '').toLowerCase()

      const costoRepuesto = data.costoRepuesto ? data.costoRepuesto.toString() : '';

      const manoObra = data.manoObra ? data.manoObra.toString() : '';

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

      const dataStr = `${nombreCompleto} ${carnet} ${celular} ${falla} ${modelo} ${observaciones} ${observacionTecnica} ${estado} ${costoRepuesto} ${manoObra} ${precio} ${fechaFormateada}`;
      return dataStr.includes(filter);
    };
  }



  getFecha() {
    this.subcriptionForm = this.formDateStar.valueChanges.subscribe((res) => {
          if (res.fechaInicio && res.fechaFin) {
            this.fechaInicio = moment(res.fechaInicio)
              .startOf('day')
              .toDate()
              .getTime();
            this.fechaFin = moment(res.fechaFin).endOf('day').toDate().getTime();
    
            console.log(
              '📅 Cambiando rango a:',
              moment(this.fechaInicio).format('DD/MM/YYYY'),
              'hasta',
              moment(this.fechaFin).format('DD/MM/YYYY'),
            );
            this.getAllEntreEntregados();
          } 
        });
  }

  getAll() {
    if (this.userTaller)
      this.subscriptionGetAllEntregados = this._recepcionUseCase
        .getAllEntregados(this.userTaller.taller)
        .subscribe((res) => {
          //this.recepcion = res;
        });
  }

  getGananciaDay(){
    if(this.userTaller){
      const fechaInicio = moment().startOf('day').toDate().getTime();
      const fechaFin = moment().endOf('day').toDate().getTime();
      this._recepcionUseCase.getAllEntregadosEntreFecha(this.userTaller.taller,fechaInicio,fechaFin).subscribe(res=>{
        if(res){
          this.entregadoDia = res
        }
      })
    }
  }

  getGananciaMonth(){
    if(this.userTaller){
      const fechaInicio = moment().startOf('month').toDate().getTime();
      const fechaFin = moment().endOf('month').toDate().getTime();
      this._recepcionUseCase.getAllEntregadosEntreFecha(this.userTaller.taller,fechaInicio,fechaFin).subscribe(res=>{
        if(res){
          this.entregadosMes = res
        }
      })
    }
  }

}
