import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ClientModel } from '../../../../../../domain/models/client.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientUseCase } from '../../../../../../domain/usecases/client-use-case';
import { ClientProductService } from '../../../../services/client-product.service';
import { Subscription } from 'rxjs';
import { ReadDocumentService } from '../../../../services/read-document.service';
import { UserModel } from '../../../../../../domain/models/user.model';

@Component({
  selector: 'app-search-cliente',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './search-cliente.component.html',
  styleUrl: './search-cliente.component.scss'
})
export class SearchClienteComponent implements OnInit, OnDestroy{
  private _clientUseCase = inject(ClientUseCase)
  private _cliente_product_service = inject(ClientProductService)
  private _ReadDocumentService = inject(ReadDocumentService)
  userTaller: UserModel|null = null
  subscriptionSearchClient = Subscription.EMPTY
  clienteData:ClientModel|null = null
  searchForm!: FormGroup

  constructor(
    private _formBuilder : FormBuilder
  ){
    this.searchFormInit()
  }

  ngOnInit(): void {
    this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionSearchClient.unsubscribe()
  }

  getAuth(){
    this._ReadDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
    })
  }
  searchFormInit(){
    this.searchForm = this._formBuilder.group({
      cliente:['',[Validators.required]]
    })
  }

  getCliente(){
    if(this.userTaller)
    this.subscriptionSearchClient= this._clientUseCase.searchClientByCi(this.userTaller.taller,this.searchForm.value.cliente).subscribe(res=>{
      console.log('Respuesta cliente',res)
      this.clienteData = res
      this._cliente_product_service.client.next(this.clienteData)
      this._cliente_product_service.clientNormal = this.clienteData
      this._cliente_product_service.clientSignal.set(this.clienteData)
    })
  }

}

  
