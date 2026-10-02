import { Injectable, signal } from '@angular/core';
import { ClientModel } from '../../../domain/models/client.model';
import { ProductModel } from '../../../domain/models/product.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { QuotationModel } from '../../../domain/models/quotation.model';
import { RecepcionModel } from '../../../domain/models/recepcion.model';

@Injectable({
  providedIn: 'root',
})
export class QuotationService {
  private _client = signal<ClientModel | null>(null);
  private _product = signal<ProductModel | null>(null);

  datosCotizacion: QuotationModel | null = null;
  datosRecepcion: RecepcionModel | null = null
  datosReparacion: RecepcionModel | null = null
  cotizacionForm!: FormGroup;
  recepcionForm!: FormGroup;
  reparacionForm!: FormGroup;
  
  constructor(private _formBuilder: FormBuilder) {
    this.cotizacionFormInit();
    this.recepcionFormInit();
    this.reparacionFormInit()
  }

  cotizacionFormInit() {
    this.cotizacionForm = this._formBuilder.group({
      falla: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(250),
          Validators.pattern(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s\.\,\-\_\/\(\)]+$/),
        ],
      ],
      repuesto: ['', [Validators.maxLength(150),Validators.pattern(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s\.\,\-\_\/\(\)]+$/)]],
      costoRepuesto: [0, [Validators.required, Validators.min(0)]],
      manoObra: [0, [Validators.required, Validators.min(0)]],
    });
  }

  recepcionFormInit() {
    this.recepcionForm = this._formBuilder.group({
      imei: ['', [Validators.pattern(/^[0-9]{15}$/)]],
      observaciones: ['', [Validators.maxLength(500)]],
    });
  }

  reparacionFormInit() {
    this.reparacionForm = this._formBuilder.group({
      reparacion: ['', [Validators.required,Validators.maxLength(500)]],
    });
  }

  setClient(cliente: ClientModel) {
    this._client.set(cliente);
  }

  getClient() {
    return this._client;
  }

  setProduct(producto: ProductModel) {
    this._product.set(producto);
  }

  getProduct() {
    return this._product;
  }
}
