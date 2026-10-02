import { Component, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { QuotationModel } from '../../../../../domain/models/quotation.model';
import { QuotationUseCase } from '../../../../../domain/usecases/quotation-use-case';
import { AuthService } from '../../../services/auth.service';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RecepcionFormComponent } from '../recepcion-form/recepcion-form.component';
import { QuotationService } from '../../../services/quotation.service';
import { filter, Subscription, take } from 'rxjs';
import { UserModel } from '../../../../../domain/models/user.model';
import moment from 'moment';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator } from '@angular/material/paginator';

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
    MatPaginator
],
  templateUrl: './quotation-table.component.html',
  styleUrl: './quotation-table.component.scss',
})
export class QuotationTableComponent implements OnInit, OnDestroy {
  cotizaciones: QuotationModel[] = [];
  cotizacionesDay: QuotationModel[] = [];
  tecnico: string = '';
  data: any;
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
    private _authService: AuthService,
    private _dialog: MatDialog,
  ) {}

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this._authService.usuario
      .pipe(
        filter((usuario): usuario is UserModel => !!usuario),
        take(1),
      )
      .subscribe((usuario) => {
        this.userTaller = usuario.taller;
        const fechaInicioStr = this.formDateStar.get('fechaInicio')?.value;
        const fechaFinStr = this.formDateStar.get('fechaFin')?.value;

        this.fechaInicio = moment(fechaInicioStr)
          .startOf('day')
          .toDate()
          .getTime();
        this.fechaFin = moment(fechaFinStr).endOf('day').toDate().getTime();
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

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  private configurarFiltroPersonalizado() {
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      const nombreCompleto =
        `${data.client?.nombre} ${data.client?.apellidos}`.toLowerCase();
      const carnet = (data.client?.carnet || '').toLowerCase();
      const celular = (data.client?.celular || '').toLowerCase();
      const falla = (data.falla || '').toLowerCase();

      const modelo = (data.product?.modelo || '').toLowerCase();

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
        this.getAllByFecha();
      } 
    });
  }

  getAllByFecha() {
    this.subcriptionGetFecha.unsubscribe();
    this.subcriptionGetFecha = this._quotationUseCase
      .getAllByFecha(this.userTaller, this.fechaInicio, this.fechaFin)
      .subscribe((res) => {
        const cotizacionesInvertidas = [...res].reverse();
        this.cotizaciones = res;
        this.dataSource.data = cotizacionesInvertidas;
        this.configurarFiltroPersonalizado();
      });
  }

  addRecepcion(item: QuotationModel) {
    this._cotizacionService.datosCotizacion = item;
    item.recepcionar = true;
    const dialogRef: MatDialogRef<RecepcionFormComponent> = this._dialog.open(
      RecepcionFormComponent, {
      width: '520px',
      maxWidth: '95vw',
      height: 'auto',
      maxHeight: '96vh', 
      panelClass: 'custom-responsive-dialog',
      disableClose: false
    }
    );
    dialogRef.afterClosed().subscribe((res) => {
      if (res) {
        this._quotationUseCase.addQuotation(this.userTaller, item);
      } else {
        item.recepcionar = false;
      }
    });
  }
}
