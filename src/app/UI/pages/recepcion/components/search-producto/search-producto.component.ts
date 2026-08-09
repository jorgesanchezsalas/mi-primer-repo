import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductUseCase } from '../../../../../../domain/usecases/product-use-case';
import { ClientProductService } from '../../../../services/client-product.service';
import { ProductModel } from '../../../../../../domain/models/product.model';
import { filter, Subscription, take } from 'rxjs';
import { ReadDocumentService } from '../../../../services/read-document.service';
import { UserModel } from '../../../../../../domain/models/user.model';
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-search-producto',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './search-producto.component.html',
  styleUrl: './search-producto.component.scss'
})
export class SearchProductoComponent implements OnInit, OnDestroy{
  private _productUseCase = inject(ProductUseCase)
  private _client_product_service = inject(ClientProductService)
  /*private _readDocumentService = inject(ReadDocumentService)
  userTaller: UserModel|null=null*/
  private _authService = inject(AuthService)
  userTaller: string = ''
  subscriptionSearchProduct = Subscription.EMPTY
  productData:ProductModel|null=null
  searchFormProduct!: FormGroup

  constructor(
    private _builder: FormBuilder
  ){
    this.searchFormProductInit()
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
    this.subscriptionSearchProduct.unsubscribe()
  }
  /*
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res

    })
  }
  */
  searchFormProductInit(){
    this.searchFormProduct = this._builder.group({
      producto:['',[Validators.required]]
    })
  }

  getProducto(){
    if(this.userTaller){
      this.subscriptionSearchProduct = this._productUseCase.searchProductByModel(this.userTaller,this.capitalizarTexto(this.searchFormProduct.value.producto))
    .pipe(take(1)).subscribe(res=>{
      if(res){
        this.productData = res
        console.log('BuscarProducto',res)
        this._client_product_service.product.next(this.productData)
        alert('Encontrado')
      } else {
        alert('No encontrado')
      }
    })
    }
    
  } 

  capitalizarTexto(texto: string): string {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}
}
