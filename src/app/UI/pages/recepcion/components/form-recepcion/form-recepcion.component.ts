import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ESTADOS, RecepcionModel } from '../../../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../../../domain/usecases/recepcion-use-case';
import { ClientProductService } from '../../../../services/client-product.service';
import { ClientModel } from '../../../../../../domain/models/client.model';
import { ReactiveFormsModule } from '@angular/forms';
import { RecepcionService } from '../../../../services/recepcion-service';
import { ProductModel } from '../../../../../../domain/models/product.model';
import { Subscription } from 'rxjs';
import { ReadDocumentService } from '../../../../services/read-document.service';
import { UserModel } from '../../../../../../domain/models/user.model';

@Component({
  selector: 'app-form-recepcion',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './form-recepcion.component.html',
  styleUrl: './form-recepcion.component.scss'
})
export class FormRecepcionComponent implements OnInit, OnDestroy{
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _client_product_service = inject(ClientProductService)
  private _recepcionService = inject(RecepcionService)
  private _readDocumentService = inject(ReadDocumentService)
  userTaller: UserModel|null=null
  subscriptionGetClient = Subscription.EMPTY
  subscriptionGetProduct = Subscription.EMPTY
  recepcionForm = this._recepcionService.recepcionForm
  cliente: ClientModel|null=null
  clienteNormal: ClientModel|null=null
  producto: ProductModel|null=null
  clientSignal = this._client_product_service.clientSignal()


  ngOnInit(): void {
    this.getClient()
    this.getClientNormal()
    this.getProducto()
    this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetClient.unsubscribe()
    this.subscriptionGetProduct.unsubscribe()
  }

  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
    })
  }

  getClient(){
    this.subscriptionGetClient = this._client_product_service.getClient().subscribe(res=>{
    this.cliente = res
    })
  }
  getClientNormal(){
    this.clienteNormal = this._client_product_service.clientNormal
  }

  getProducto(){
    this.subscriptionGetProduct = this._client_product_service.getProduct().subscribe(res=>{
      this.producto = res
    })
  }

  addRecepcion(){
    if(this.cliente){
          const recepcion: RecepcionModel = {
            fecha: Date.now(),
            cliente: this.cliente,
            celular: this.producto,
            estado: ESTADOS.PENDIENTE,
            ...this.recepcionForm.value
          }
          if(this.userTaller)
          this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
        }
  }
}
