import { inject, Injectable, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientModel } from '../../../domain/models/client.model';
import { BehaviorSubject } from 'rxjs';
import { SIGNAL } from '@angular/core/primitives/signals';
import { ProductModel } from '../../../domain/models/product.model';

@Injectable({
  providedIn: 'root',
})

export class RecepcionService {
  private _client = signal<ClientModel|null>(null)
  private _product = signal<ProductModel|null>(null)
  recepcionForm!: FormGroup
  constructor(
    private _formBuilder: FormBuilder
  ){
    this.recepcionFormInit()
  }

  recepcionFormInit(){
    this.recepcionForm = this._formBuilder.group({
      imei: ['',[Validators.required]],
      falla: ['',[Validators.required]],
      tecnicoAsignado: ['',[Validators.required]],
      observaciones: ['',[Validators.required]],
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
