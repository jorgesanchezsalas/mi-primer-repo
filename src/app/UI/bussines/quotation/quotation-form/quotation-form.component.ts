import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { QuotationUseCase } from '../../../../../domain/usecases/quotation-use-case';
import { ClientProductService } from '../../../services/client-product.service';
import { QuotationService } from '../../../services/quotation.service';
import { ClientModel } from '../../../../../domain/models/client.model';
import { ProductModel } from '../../../../../domain/models/product.model';
import { QuotationModel } from '../../../../../domain/models/quotation.model';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogClose, MatDialogModule, MatDialogRef } from "@angular/material/dialog";
import { CommonModule } from '@angular/common';
import { filter, Subscription, take } from 'rxjs';
import { SearchClienteComponent } from '../../client/search-cliente/search-cliente.component';
import { SearchProductoComponent } from '../../../pages/recepcion/components/search-producto/search-producto.component';
import { UserModel } from '../../../../../domain/models/user.model';
import { AuthService } from '../../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';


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
  userTaller:string = ''
  private _cotizacionUseCase = inject(QuotationUseCase)
  private _clien_product_service = inject(ClientProductService)
  private _cotizacionService = inject(QuotationService)
  private _authService = inject(AuthService)
  private _dialogRef = inject(MatDialogRef<QuotationFormComponent>);
  private _snackBar = inject(MatSnackBar)

  subscriptionGetClient = Subscription.EMPTY
  subscriptionGetProduct = Subscription.EMPTY
  cotizacionForm = this._cotizacionService.cotizacionForm
  cliente: ClientModel|null=null
  producto: ProductModel|null=null

  ngOnInit(): void {
    this.cotizacionForm.reset()
    this._authService.usuario.pipe(
      filter((usuario): usuario is UserModel => !!usuario),
      take(1)).subscribe(usuario=>{
        this.userTaller = usuario.taller
      })
    this.getClient()
    this.getProduct()
    this.resetData()
    
  }

  ngOnDestroy(): void {
    this.subscriptionGetClient.unsubscribe()
    this.subscriptionGetProduct.unsubscribe()
  }

  getClient(){
    this.subscriptionGetClient = this._clien_product_service.getClient().subscribe(res=>{
      if(res){
        this.cliente = res
      }
    })
  }

  getProduct(){
    this.subscriptionGetProduct = this._clien_product_service.getProduct().subscribe(res=>{
      if(res){
        this.producto = res
      }
    })
  }

  addCotizacion(){
    if(this.cliente && this.producto && this.userTaller){
      const cotizacion: QuotationModel = {
        fecha: Date.now(),
        client: this.cliente,
        product: this.producto,
        falla: this.capitalizarTexto(this.cotizacionForm.value.falla),
        repuesto: this.capitalizarTexto(this.cotizacionForm.value.repuesto),
        costoRepuesto: this.cotizacionForm.value.costoRepuesto,
        manoObra: this.cotizacionForm.value.manoObra,
        precio: this.cotizacionForm.value.costoRepuesto + this.cotizacionForm.value.manoObra,
        recepcionar: false
      }
      this._cotizacionUseCase.addQuotation(this.userTaller, cotizacion).then(()=>{
        this._snackBar.open('Cotización realizada con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
      })
    }
    this.cotizacionForm.reset()
  }

  get totalCotizacion():number {
    const costo = Number(this.cotizacionForm.get('costoRepuesto')?.value) || 0
    const manoObra = Number(this.cotizacionForm.get('manoObra')?.value) || 0
    return costo + manoObra
  }

  closeForm(result: boolean = false): void {
    this.resetData()
    this._dialogRef.close(result);
  }

  resetData(): void {
    this.cliente = null;
    this.producto= null;
    if (this.cotizacionForm) {
      this.cotizacionForm.reset();
    }
  }

  capitalizarTexto(texto: string): string {
    if (!texto) return '';
    return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
  }
}
