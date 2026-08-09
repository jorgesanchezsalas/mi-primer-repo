import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientModel } from '../../../../../domain/models/client.model';
import { ClientUseCase } from '../../../../../domain/usecases/client-use-case';
import { ClientProductService } from '../../../services/client-product.service';
import { filter, Subscription, take } from 'rxjs';
import { ReadDocumentService } from '../../../services/read-document.service';
import { UserModel } from '../../../../../domain/models/user.model';
import { AuthService } from '../../../services/auth.service';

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
  //private _readDocumentService = inject(ReadDocumentService)
  private _authService = inject(AuthService)
  //userTaller: UserModel|null=null
  userTaller: string = ''
  subscriptionSearchCliente =Subscription.EMPTY
  clienteData:ClientModel|null = null
  searchForm!: FormGroup

  constructor(
    private _formBuilder : FormBuilder
  ){
    this.searchFormInit()
  }

  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter(usuario => usuario !== null),
      take(1)).subscribe(usuario=>{
        this.userTaller = usuario.taller
      })
    //this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionSearchCliente.unsubscribe()
  }
  /*
  getAuth(){
      this._readDocumentService.getUsuarioTaller().subscribe(res=>{
        this.userTaller = res
      })
    }
*/
  searchFormInit(){
    this.searchForm = this._formBuilder.group({
      cliente:['',[Validators.required]]
    })
  }

  getCliente(){
    if(this.userTaller) {
      this.subscriptionSearchCliente = this._clientUseCase.searchClientByCi(this.userTaller,this.searchForm.value.cliente).pipe(take(1)).subscribe(res=>{
       if (this.subscriptionSearchCliente) {
      this.subscriptionSearchCliente.unsubscribe();
    }
        if (res) {
          console.log('Cliente encontrado con éxito:', res);
          this.clienteData = res;
          this._cliente_product_service.client.next(this.clienteData);
          alert('Cliente Encontrado')
        } else {
          console.log('La base de datos respondió, pero el cliente NO existe.');
          this.clienteData = null; // Limpiamos el estado anterior
          this._cliente_product_service.client.next(null);
          alert('Cliente no encontrado');
        }
       
        /* this.clienteData = res
        this._cliente_product_service.client.next(this.clienteData)*/
    })
    }

    
  }

}
