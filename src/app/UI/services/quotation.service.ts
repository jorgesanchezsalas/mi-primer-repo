import { Injectable, signal } from '@angular/core';
import { ClientModel } from '../../../domain/models/client.model';
import { ProductModel } from '../../../domain/models/product.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';
import { QuotationModel } from '../../../domain/models/quotation.model';

@Injectable({
  providedIn: 'root'
})
export class QuotationService {
  private _client = signal<ClientModel|null>(null)
  private _product = signal<ProductModel|null>(null)
  datosCotizacion : QuotationModel|null = null

  cotizacionForm!: FormGroup
  recepcionForm!: FormGroup
  constructor(
    private _formBuilder: FormBuilder
  ) { 
    this.cotizacionFormInit()
    this.recepcionFormInit()
  }

  cotizacionFormInit(){
    this.cotizacionForm = this._formBuilder.group({
      falla: ['',[Validators.required]],
      repuesto: ['',[Validators.required]],
      costoRepuesto: [0,[Validators.required, Validators.min(10)]],
      manoObra: [0,[Validators.required, Validators.min(10)]],
    })
  }

  recepcionFormInit(){
    this.recepcionForm = this._formBuilder.group({
      imei: ['',[Validators.required]],
      observaciones: ['',[Validators.required]]
    })
  }

  setClient(cliente:ClientModel){
    this._client.set(cliente)

  }

  getClient(){
    return this._client
  }

  setProduct(producto:ProductModel){
    this._product.set(producto)
  }

  getProduct(){
    return this._product
  }
}
