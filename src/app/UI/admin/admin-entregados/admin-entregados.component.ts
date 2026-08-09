import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { DatosRecepcionService } from '../../services/datos-recepcion.service';
import { ESTADOS, RecepcionModel } from '../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../domain/usecases/recepcion-use-case';
import { EntregadosModel } from '../../../../domain/models/entregados.model';
import { debounceTime, distinctUntilChanged, filter, Subject, Subscription, take, takeUntil } from 'rxjs';
import moment from 'moment';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { ReadDocumentService } from '../../services/read-document.service';
import { UserModel } from '../../../../domain/models/user.model';
import { AuthService } from '../../services/auth.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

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
  ],
  templateUrl: './admin-entregados.component.html',
  styleUrl: './admin-entregados.component.scss',
})
export class AdminEntregadosComponent implements OnInit, OnDestroy {
  //recepcion: EntregadosModel[] = [];
  entregadoDia: EntregadosModel[] = [];
  entregadosMes: EntregadosModel[] = [];
 // Se queda fija con el valor de HOY

  subscriptionGetAllEntregados = Subscription.EMPTY;
  subscriptionGetEntregados = Subscription.EMPTY;
  subcriptionForm = Subscription.EMPTY
  //private _readDocumentService = inject(ReadDocumentService)
  private _authService = inject(AuthService);
  private destroy$ = new Subject<void>();
  userTaller: UserModel | null = null;

  /*
  fechaInicio = moment().startOf('day').toDate().getTime()
  fechaFin = moment().endOf('day').toDate().getTime()
  
    entregados: EntregadosModel[] = [] 
  
    formDate = new FormGroup({
      fechaInicio: new FormControl(),
      fechaFin: new FormControl()
    })
  */

  // --- DATOS DEL DÍA (SIEMPRE EN TIEMPO REAL) ---
  totalEquiposDia: number = 0;
  gananciaDiaActual: number = 0;

  // --- DATOS DEL RANGO (DINÁMICOS POR FILTRO) ---
  totalEquiposRango: number = 0;
  gananciaRangoFiltrado: number = 0;
  //fechaInicio = moment().startOf('day').toDate().getTime();
  //fechaFin = moment().endOf('day').toDate().getTime();
  fechaInicio!: number
  fechaFin!: number

  formDateStar = new FormGroup({
    fechaInicio: new FormControl(moment().format('YYYY-MM-DD')),
    fechaFin: new FormControl(moment().format('YYYY-MM-DD')),
  });


  displayedColumns: string[] = [
    'Nro',
    'fechaEntrega',
    'fechaRecepcion',
    'cliente',
    'celular',
    'falla',
    'tecnicoAsignado',
    'observaciones',
    'estado',
    'entrego',
    'precio',
  ];
  dataSource = new MatTableDataSource();
private rangoSubscription?: Subscription;
  constructor(private _recepcionUseCase: RecepcionUseCase) {}

  ngOnInit(): void {
    //this.getAll()
    //this.getAuth()
    this._authService.usuario
      .pipe(
        filter((usuario) => usuario !== null),
        take(1),
      )
      .subscribe((usuario) => {
        this.userTaller = usuario;
        this.escucharDatosDiaHoy()

        this.fechaInicio = moment().startOf('day').valueOf();
        this.fechaFin = moment().endOf('day').valueOf();

        this.configurarFiltroFechasReactivo()
        this.obtenerDatosTablaPorRango()
        //this.getAllEntreEntregados()
        this.configurarFiltroPersonalizado()
      });
    //this.getAllEntreEntregados();
    
    //this.getTotalDia()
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
  /*
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
      this.getAll()
    })
  }
*/

escucharDatosDiaHoy() {
    if (!this.userTaller) return;

    const inicioHoy = moment().startOf('day').valueOf();
    const finHoy = moment().endOf('day').valueOf();

    this._recepcionUseCase
      .getAllEntregadosEntreFecha(this.userTaller.taller, inicioHoy, finHoy)
      .pipe(takeUntil(this.destroy$)) // Permanece vivo hasta cerrar la pantalla
      .subscribe((res) => {
        // Al usar el stream constante, Firebase nos avisará cada cambio en "Hoy"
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

  /**
   * ESCUCHA 2: Se encarga de la tabla y los contadores del rango seleccionado.
   * Se dispara cada vez que el rango de fechas cambia.
   */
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

        // Calculamos los totales específicos de este rango
        this.totalEquiposRango = res.length;
        this.gananciaRangoFiltrado = ingresosCaja - perdidasPorRepuesto - costoRepuestosExitosos;


      });
  }

  /**
   * Valida que el filtro solo reaccione cuando ambas fechas estén seleccionadas
   */
  configurarFiltroFechasReactivo() {
    this.formDateStar.valueChanges
      .pipe(
        filter(({ fechaInicio, fechaFin }) => !!fechaInicio && !!fechaFin),
        takeUntil(this.destroy$)
      )
      .subscribe(({ fechaInicio, fechaFin }) => {
        this.fechaInicio = moment(fechaInicio).startOf('day').valueOf();
        this.fechaFin = moment(fechaFin).endOf('day').valueOf();

        // Actualizamos la consulta del rango (la del día no se entera de esto)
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

      // Control seguro en caso de que 'product' venga null de Firebase
      const modelo = (data.celular.modelo || '').toLowerCase();

      // Agregamos Observaiones 
      const observaciones = (data.observaciones || '').toLowerCase()

      // Agregamos por el Estado
      const estado = (data.estado || '').toLowerCase()

      // Agregamos el Precio convertido a string
      const precio = data.precio ? data.precio.toString() : '';

      // Agregamos la Fecha convertida a texto legible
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

      const dataStr = `${nombreCompleto} ${carnet} ${celular} ${falla} ${modelo} ${observaciones} ${estado} ${precio} ${fechaFormateada}`;
      return dataStr.includes(filter);
    };
  }



  getFecha() {/*
    this.formDate.valueChanges.subscribe((res) => {
      console.log(res);
      this.fechaInicio = moment(res.fechaInicio)
        .startOf('days')
        .toDate()
        .getTime();
      this.fechaFin = moment(res.fechaFin).endOf('days').toDate().getTime();
      this.getAllEntreEntregdos();
    });*/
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
          } /*
          this.fechaInicio = moment(res.fechaInicio).startOf('day').toDate().getTime()
          this.fechaFin = moment(res.fechaFin).endOf('day').toDate().getTime()
          this.getAllByFecha()*/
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
/*
  getAllEntreEntregados() {
    if (this.userTaller){
      this.dataSource.data=[]
      this.subscriptionGetEntregados = this._recepcionUseCase
        .getAllEntregadosEntreFecha(
          this.userTaller.taller,
          this.fechaInicio,
          this.fechaFin,
        )
        .subscribe((res) => {
         // this.recepcion = res;
          console.log('respu',res)
          this.dataSource.data = res
        });
    }
  }
*/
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

/*
  getTotal() {
    return this.recepcion.reduce((s, i) => {
      return s + Number(i.manoObra);
    }, 0);
  }
*//*
  getTotalDia() {
    return this.entregadoDia.reduce((s, i) => {
      return s + Number(i.manoObra);
    }, 0);
  }

  getTotalMes() {
    return this.entregadosMes.reduce((s, i) => {
      return s + Number(i.manoObra);
    }, 0);
  }*/
}
