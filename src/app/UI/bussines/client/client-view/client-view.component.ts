import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ClientTableComponent } from '../client-table/client-table.component';
import { MatDialog } from '@angular/material/dialog';
import { ClientService } from '../../../services/client';
import { ClientForm } from '../../../../componentes/formularios/client-form/client-form';
import { ClientSearchByCiComponent } from "../client-search-by-ci/client-search-by-ci.component";
import { ClientUseCase } from '../../../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../../../domain/models/client.model';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { FormControl, FormGroup, FormsModule } from '@angular/forms';
import moment from 'moment';
import { DatosService } from '../../../services/datos.service';
@Component({
  selector: 'app-client-view',
  standalone: true,
  imports: [
    ClientTableComponent,
    FormsModule
],
  templateUrl: './client-view.component.html',
  styleUrl: './client-view.component.scss'
})
export class ClientViewComponent implements OnInit, OnDestroy{
  private _dialog = inject(MatDialog)
  private _clientService = inject(ClientService) 
  private _clientUseCase = inject(ClientUseCase)
  private _authService = inject(AuthService)
  private _datosService = inject(DatosService)
  usuario = this._authService.usuarioComputed
  clientes: ClientModel[]=[]
  clientsMonth: ClientModel[]=[]
  subscription = Subscription.EMPTY
  subscriptionMonth = Subscription.EMPTY
  totalCliente: number = 0
  clientRegister: number = 0
  textBuscado: string = ''
  confirmarText: string = ''

  

  starMonth = moment().startOf('month').toDate().getTime()
  endMonth = moment().endOf('month').toDate().getTime()

  ngOnInit(): void {
    this.getTotalCliente()
    this.getMonth()
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe()
    this.subscriptionMonth.unsubscribe()
  }

  confirmar(){
    this.confirmarText = this.textBuscado
    console.log(this.confirmarText)
  }

  getMonth(){
    /*this._clientUseCase.getAllClientsByMonth(this.usuario()!.taller,this.starMonth,this.endMonth).subscribe(res=>{
      this.clientsMonth = res
      this.clientRegister = this.clientsMonth.length
    })
    */
   this._datosService.clientes$.subscribe(res=>{
    if(res){
      this.clientsMonth = res.filter(fecha=>{
        return fecha.fechaRegistro >= this.starMonth && fecha.fechaRegistro <= this.endMonth
      })
      this.clientRegister = this.clientsMonth.length
    }
    
   })

  }

  getTotalCliente(){
    /*this.subscription = this._clientUseCase.getAll(this.usuario()!.taller).subscribe(res=>{
      this.clientes = res
      this.totalCliente = this.clientes.length
    })*/
   this._datosService.clientes$.subscribe(res=>{
    if(res){
      this.totalCliente = res.length
    }
   })
    
  }

  addClient(){
    this._clientService.editable = false
    this._dialog.open(ClientForm)
  }
}
