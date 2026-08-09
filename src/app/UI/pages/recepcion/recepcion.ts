import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatAnchor } from "@angular/material/button";
import { MatDialog } from '@angular/material/dialog';
import { RecepcionTable } from '../../../componentes/tables/recepcion-table/recepcion-table';
import { RecepcionForm } from '../../../componentes/formularios/recepcion-form/recepcion-form';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientTable } from '../../../componentes/tables/client-table/client-table';
import { ClientSearchTable } from '../../../componentes/tables/client-search-table/client-search-table';
import { RecepcionService } from '../../services/recepcion-service';
import { ClientModel } from '../../../../domain/models/client.model';
import { Subscription } from 'rxjs';
import { ProductSearchTable } from '../../../componentes/tables/product-search-table/product-search-table';

import { ProductoDatos } from './producto-datos/producto-datos';
import { RecepcionUseCase } from '../../../../domain/usecases/recepcion-use-case';
import { ESTADOS, RecepcionModel } from '../../../../domain/models/recepcion.model';
import { ClienteDatos } from './cliente-datos/cliente-datos';
import { TrabajosComponent } from "../../../componentes/trabajos/trabajos.component";
import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { ProductModel } from '../../../../domain/models/product.model';
import { SearchClienteComponent } from './components/search-cliente/search-cliente.component';
import { SearchProductoComponent } from "./components/search-producto/search-producto.component";
import { FormRecepcionComponent } from "./components/form-recepcion/form-recepcion.component";
import { ReadDocumentService } from '../../services/read-document.service';
import { UserModel } from '../../../../domain/models/user.model';

@Component({
  selector: 'app-recepcion',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ProductoDatos,
    ClienteDatos,
    TrabajosComponent,
    SearchClienteComponent,
    SearchProductoComponent,
    FormRecepcionComponent
],
  templateUrl: './recepcion.html',
  styleUrl: './recepcion.scss',
})
export class Recepcion implements OnInit{
  subscriptionClient = Subscription.EMPTY
  
  private _recepcionService = inject(RecepcionService)
  private _dialog = inject(MatDialog)
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _formBuilder = inject(FormBuilder)
  private _clienteUseCase = inject(ClientUseCase)
  private _productUseCase = inject(ProductUseCase)
   private _ReadDocumentService = inject(ReadDocumentService)
    userTaller: UserModel|null = null

  cliente:ClientModel|null = null
  producto:ProductModel|null = null
  //producto = this._recepcionService.getProduct()
  recepcionForm = this._recepcionService.recepcionForm
  searchForm!: FormGroup
  searchFormProduct!: FormGroup

  ngOnInit(): void {
    this.searchFormInit()
    this.searchFormProductInit()
    this.getAuth()
  }

  getAuth(){
    this._ReadDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
    })
  }

  searchFormInit(){
    this.searchForm = this._formBuilder.group({
      cliente: ['',[Validators.required]]
    }
    )
  }

  searchFormProductInit(){
    this.searchFormProduct = this._formBuilder.group({
      producto: ['',[Validators.required]]
    })
  }

  getCliente(){
    if(this.userTaller)
    this._clienteUseCase.searchClientByCi(this.userTaller.taller,this.searchForm.value.cliente).subscribe(res=>{
      console.log('Respuesta cliente',res)
      this.cliente = res
    })
  }

  getProducto(){
    if(this.userTaller)
    this._productUseCase.searchProductByModel(this.userTaller.taller,this.searchFormProduct.value.producto).subscribe(res=>{
      this.producto = res
    })
  }

  buscarCliente(){
    this._dialog.open(ClientSearchTable)
  }

  buscarProducto(){
    this._dialog.open(ProductSearchTable)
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
