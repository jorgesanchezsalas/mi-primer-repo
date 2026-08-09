import { Component, inject, Inject, OnDestroy, OnInit } from '@angular/core';
import { SearchClienteComponent } from "../../client/search-cliente/search-cliente.component";
import { SearchProductoComponent } from "../../../pages/recepcion/components/search-producto/search-producto.component";
import { QuotationFormComponent } from "../quotation-form/quotation-form.component";
import { QuotationUseCase } from '../../../../../domain/usecases/quotation-use-case';
import { QuotationModel } from '../../../../../domain/models/quotation.model';
import { CommonModule } from '@angular/common';
import { ESTADOS, RecepcionModel } from '../../../../../domain/models/recepcion.model';
import { RecepcionService } from '../../../services/recepcion-service';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { AuthService } from '../../../services/auth.service';
import { QuotationTableComponent } from "../quotation-table/quotation-table.component";
import { QuotationService } from '../../../services/quotation.service';
import { MatDialog } from '@angular/material/dialog';
import moment from 'moment'
import { filter, Subscription, take } from 'rxjs';
@Component({
  selector: 'app-quotation-view',
  standalone: true,
  imports: [
    CommonModule,
    //SearchClienteComponent, SearchProductoComponent, QuotationFormComponent,
    QuotationTableComponent
],
  templateUrl: './quotation-view.component.html',
  styleUrl: './quotation-view.component.scss'
})
export class QuotationViewComponent implements OnInit, OnDestroy{
  private _quotationService = inject(QuotationService)
  private _dialog = inject(MatDialog)
  private _authService = inject(AuthService)
  private _quotationUseCase = inject(QuotationUseCase)
  userTaller: string = ''
  subcriptionGetDayTotal = Subscription.EMPTY
  subcriptionGetDayTrue = Subscription.EMPTY
  subcriptionGetDayFalse = Subscription.EMPTY
  quotationDay:number = 0
  quotationTrue: number = 0
  quotationFalse: number = 0
  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter(usuario=>usuario!=null),
      take(1)).subscribe(usuario=>{
        this.userTaller = usuario.taller
        this.getAllDay()
      })
  }

  ngOnDestroy(): void {
    this.subcriptionGetDayTotal.unsubscribe()
    this.subcriptionGetDayFalse.unsubscribe()
    this.subcriptionGetDayTrue.unsubscribe()
  }

  getAllDay(){
      const fStar = moment().startOf('days').toDate().getTime()
      const fEnd = moment().endOf('days').toDate().getTime()
      console.log('i',fStar,'f',fEnd)
      this.subcriptionGetDayTotal.unsubscribe()
      this.subcriptionGetDayTotal = this._quotationUseCase.getAllByFecha(this.userTaller,fStar,fEnd).subscribe(res=>{
        if(res){
          console.log('por fecha',res)
          this.quotationDay = res.filter(datos=>{
            return datos.fecha >= fStar && datos.fecha <= fEnd
          }).length
          this.quotationFalse = res.filter(datos=>{
            return (datos.fecha >= fStar && datos.fecha <= fEnd) && datos.recepcionar === false 
          }).length
          this.quotationTrue = res.filter(datos=>{
            return (datos.fecha >= fStar && datos.fecha <= fEnd) && datos.recepcionar === true 
          }).length
        }
      })
    }

  cotizar(){
    this._dialog.open(QuotationFormComponent)
  }
}
