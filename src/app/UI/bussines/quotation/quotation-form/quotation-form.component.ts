import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { QuotationUseCase } from '../../../../../domain/usecases/quotation-use-case';
import { ClientProductService } from '../../../services/client-product.service';
import { QuotationService } from '../../../services/quotation.service';
import { ClientModel } from '../../../../../domain/models/client.model';
import { ProductModel } from '../../../../../domain/models/product.model';
import { QuotationModel } from '../../../../../domain/models/quotation.model';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogClose, MatDialogModule } from "@angular/material/dialog";
import { CommonModule } from '@angular/common';
import { filter, Subscription, take } from 'rxjs';
import { SearchClienteComponent } from '../../client/search-cliente/search-cliente.component';
import { SearchProductoComponent } from '../../../pages/recepcion/components/search-producto/search-producto.component';
import { MatButton } from "@angular/material/button";
import { UserModel } from '../../../../../domain/models/user.model';
import { ReadDocumentService } from '../../../services/read-document.service';
import { AuthService } from '../../../services/auth.service';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';

@Component({
  selector: 'app-quotation-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogClose,
    CommonModule,
    SearchClienteComponent,
    SearchProductoComponent,
    MatDialogModule
],
  templateUrl: './quotation-form.component.html',
  styleUrl: './quotation-form.component.scss'
})
export class QuotationFormComponent implements OnInit, OnDestroy {
  subcriptionUser = Subscription.EMPTY
  //user : UserModel|null = null
  userTaller:string = ''
  private _cotizacionUseCase = inject(QuotationUseCase)
  private _clien_product_service = inject(ClientProductService)
  private _cotizacionService = inject(QuotationService)
  //private _readDocumentService = inject(ReadDocumentService)
  private _authService = inject(AuthService)
  subscriptionGetClient = Subscription.EMPTY
  subscriptionGetProduct = Subscription.EMPTY

  cotizacionForm = this._cotizacionService.cotizacionForm
  cliente: ClientModel|null=null
  producto: ProductModel|null=null

  ngOnInit(): void {
    this.cotizacionForm.reset()
    this._authService.usuario.pipe(
      filter(usuario => usuario !== null),
      take(1)).subscribe(usuario=>{
        this.userTaller = usuario.taller
      })
    this.getClient()
    this.getProduct()
    //this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetClient.unsubscribe()
    this.subscriptionGetProduct.unsubscribe()
  }
  /*
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.user = res
    })
  }*/

  getClient(){
    this.subscriptionGetClient = this._clien_product_service.getClient().subscribe(res=>{
      console.log('getcliente-',res)
      this.cliente = res
    })
  }

  getProduct(){
    this.subscriptionGetProduct = this._clien_product_service.getProduct().subscribe(res=>{
      console.log('getproducto-',res)
      this.producto = res
    })
  }

  addCotizacion(){
    console.log(this.userTaller)
    
    if(this.cliente && this.userTaller){
      const cotizacion: QuotationModel = {
        fecha: Date.now(),
        client: this.cliente,
        product: this.producto,
        falla: this.cotizacionForm.value.falla,
        repuesto: this.cotizacionForm.value.repuesto,
        costoRepuesto: this.cotizacionForm.value.costoRepuesto,
        manoObra: this.cotizacionForm.value.manoObra,
        precio: this.cotizacionForm.value.costoRepuesto + this.cotizacionForm.value.manoObra,
        recepcionar: false
      }
      this._cotizacionUseCase.addQuotation(this.userTaller, cotizacion).then(()=>{
        alert('Cotizacion exitosa')
      })
    }
    this.cotizacionForm.reset()
  }
}
