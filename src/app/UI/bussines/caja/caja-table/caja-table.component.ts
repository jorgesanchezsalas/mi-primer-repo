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

@Component({
  selector: 'app-caja-table',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule
  ],
  templateUrl: './caja-table.component.html',
  styleUrl: './caja-table.component.scss'
})
export class CajaTableComponent implements OnInit, OnDestroy{
  userTaller: UserModel| null = null
  gananciaDiaActual = 0
  subscriptionGetAll = Subscription.EMPTY 
  private destroy$ = new Subject<void>();
  signalContadores = input.required<WritableSignal<{reparados: number,noReparados: number, ganaciaDia: number}>>()

  constructor(
    private _authService: AuthService,
    private _recepcionUseCase: RecepcionUseCase
  ){}
  displayedColumns: string[] = [
      'Nro',
      'fecha',
      'cliente',
      'celular',
      'falla',
      'observaciones',
      'estado',
      'precio',
      'entregar',
    ];
  dataSource = new MatTableDataSource();

  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter((usuario)=>usuario!==null),
      take(1),
    ).subscribe((usuario)=>{
      this.userTaller = usuario
      this.escucharDatosDiaHoy()
      this.getAll()
      
    })
  }

  ngOnDestroy(): void {
      this.subscriptionGetAll.unsubscribe()
  }

  getAll(){
    this.subscriptionGetAll.unsubscribe()

    if(this.userTaller){
      this.subscriptionGetAll = this._recepcionUseCase.getAllByEntrega(this.userTaller.taller).subscribe(res=>{
      if(res){
        this.dataSource.data = res
        const reparados = res.filter(data=>data.estado === ESTADOS.REPARADO).length
        const noReparados = res.filter(data=>data.estado === ESTADOS.NO_REPARADO).length
        console.log('-->',res)
        this.configurarFiltroPersonalizado()
        this.signalContadores().set({
          reparados: reparados,
          noReparados: noReparados,
          ganaciaDia: this.gananciaDiaActual
        })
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
  
          //this.totalEquiposDia = res.length;
          //this.gananciaDiaActual = res.reduce((total, item) => total + (Number(item.precio) || 0), 0);
          this.gananciaDiaActual = ingresosCaja - perdidasPorRepuesto - costoRepuestosExitosos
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
        precio: recepcion.precio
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
}
