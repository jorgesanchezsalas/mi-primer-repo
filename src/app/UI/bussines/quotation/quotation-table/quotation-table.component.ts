import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { QuotationModel } from '../../../../../domain/models/quotation.model';
import {
  ESTADOS,
  RecepcionModel,
} from '../../../../../domain/models/recepcion.model';
import { QuotationUseCase } from '../../../../../domain/usecases/quotation-use-case';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { AuthService } from '../../../services/auth.service';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { MatCommonModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RecepcionFormComponent } from '../recepcion-form/recepcion-form.component';
import { QuotationService } from '../../../services/quotation.service';
import { filter, Subscription, take } from 'rxjs';
import { UserModel } from '../../../../../domain/models/user.model';
import { ReadDocumentService } from '../../../services/read-document.service';
import moment from 'moment';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-quotation-table',
  standalone: true,
  imports: [
    CommonModule,
    ɵInternalFormsSharedModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
  ],
  templateUrl: './quotation-table.component.html',
  styleUrl: './quotation-table.component.scss',
})
export class QuotationTableComponent implements OnInit, OnDestroy {
  cotizaciones: QuotationModel[] = [];
  cotizacionesDay: QuotationModel[] = [];
  tecnico: string = '';
  data: any;
  //user: UserModel|null=null
  userTaller: string = '';
  subscriptionGetAll = Subscription.EMPTY;
  subscriptionGetAllRecepcionar = Subscription.EMPTY;
  subcriptionForm = Subscription.EMPTY;
  subcriptionGetFecha = Subscription.EMPTY;
  subcriptionGetDay = Subscription.EMPTY;

  fechaInicio = moment().startOf('day').toDate().getTime();
  fechaFin = moment().endOf('day').toDate().getTime();

  formDateStar = new FormGroup({
    fechaInicio: new FormControl(moment().format('YYYY-MM-DD')),
    fechaFin: new FormControl(moment().format('YYYY-MM-DD')),
  });
  aprobado = signal<string>('');
  estado: boolean = false;

  quotationDay: number = 0;
  quotationTrue: number = 0;
  quotationFalse: number = 0;

  displayedColumns: string[] = [
    'Nro',
    'fecha',
    'cliente',
    'celular',
    'falla',
    'precio',
    'recepcionar',
  ];
  dataSource = new MatTableDataSource();

  constructor(
    private _quotationUseCase: QuotationUseCase,
    private _cotizacionService: QuotationService,
    //private _readDocument: ReadDocumentService,
    private _authService: AuthService,
    private _dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    this._authService.usuario
      .pipe(
        filter((usuario) => usuario !== null),
        take(1),
      )
      .subscribe((usuario) => {
        this.userTaller = usuario.taller;
        const fechaInicioStr = this.formDateStar.get('fechaInicio')?.value;
        const fechaFinStr = this.formDateStar.get('fechaFin')?.value;

        // Seteamos los milisegundos exactos basados en esos strings
        this.fechaInicio = moment(fechaInicioStr)
          .startOf('day')
          .toDate()
          .getTime();
        this.fechaFin = moment(fechaFinStr).endOf('day').toDate().getTime();
        //this.getAll()
        this.getAllByFecha();
        this.getFecha();
      });
  }

  ngOnDestroy(): void {
    this.subscriptionGetAll.unsubscribe();
    this.subscriptionGetAllRecepcionar.unsubscribe();
    this.subcriptionGetFecha.unsubscribe();
    this.subcriptionGetDay.unsubscribe();
    this.subcriptionForm.unsubscribe();
  }
  /*
  getAuth(){
    this._readDocument.getUsuarioTaller().subscribe(res=>{
      console.log('taller',res)
      this.user = res
      this.getAll()
    })

  }
    */

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  private configurarFiltroPersonalizado() {
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      const nombreCompleto =
        `${data.client?.nombre} ${data.client?.apellidos}`.toLowerCase();
      const carnet = (data.client?.carnet || '').toLowerCase();
      const celular = (data.client?.celular || '').toLowerCase();
      const falla = (data.falla || '').toLowerCase();

      // Control seguro en caso de que 'product' venga null de Firebase
      const modelo = (data.product?.modelo || '').toLowerCase();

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

      const dataStr = `${nombreCompleto} ${carnet} ${celular} ${falla} ${modelo} ${precio} ${fechaFormateada}`;
      return dataStr.includes(filter);
    };
  }

  getAllEstado() {
    if (this.aprobado() === '') {
      return;
    } else {
      if (this.aprobado() === 'true') {
        this.estado = true;
      } else {
        this.estado = false;
      }
      const fStar = moment().startOf('day').toDate().getTime();
      const fEnd = moment().endOf('day').toDate().getTime();
      this.subcriptionGetDay = this._quotationUseCase
        .getAllByEstado(this.userTaller, fStar, fEnd, this.estado)
        .subscribe((res) => {
          if (res) {
            this.cotizaciones = res;
            setTimeout(() => {
              this.aprobado.set('');
            }, 50);
          }
        });
    }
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
        this.getAllByFecha();
      } /*
      this.fechaInicio = moment(res.fechaInicio).startOf('day').toDate().getTime()
      this.fechaFin = moment(res.fechaFin).endOf('day').toDate().getTime()
      this.getAllByFecha()*/
    });
  }

  /*getAll(){
    if(this.userTaller)
      this.subscriptionGetAll.unsubscribe()
      this.subscriptionGetAll = this._quotationUseCase.getAllRecepcionar(this.userTaller).subscribe(res=>{
      this.cotizaciones = res
      this.dataSource.data = res
      this.configurarFiltroPersonalizado()
    })
  }*/

  getAllByFecha() {
    this.subcriptionGetFecha.unsubscribe();
    this.subcriptionGetFecha = this._quotationUseCase
      .getAllByFecha(this.userTaller, this.fechaInicio, this.fechaFin)
      .subscribe((res) => {
        this.cotizaciones = res;
        this.dataSource.data = res;
        console.log('cotizaciones...', res);
        this.configurarFiltroPersonalizado();
      });
  }

  addRecepcion(item: QuotationModel) {
    this._cotizacionService.datosCotizacion = item;
    item.recepcionar = true;
    //this._dialog.open(RecepcionFormComponent)
    const dialogRef: MatDialogRef<RecepcionFormComponent> = this._dialog.open(
      RecepcionFormComponent,
    );
    dialogRef.afterClosed().subscribe((res) => {
      if (res) {
        this._quotationUseCase.addQuotation(this.userTaller, item);
        //this.getAll()
      } else {
        item.recepcionar = false;
      }
    });
  }
}
