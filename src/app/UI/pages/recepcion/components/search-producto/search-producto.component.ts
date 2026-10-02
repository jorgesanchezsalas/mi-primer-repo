import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductUseCase } from '../../../../../../domain/usecases/product-use-case';
import { ClientProductService } from '../../../../services/client-product.service';
import { ProductModel } from '../../../../../../domain/models/product.model';
import { filter, Subscription, take } from 'rxjs';
import { UserModel } from '../../../../../../domain/models/user.model';
import { AuthService } from '../../../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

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
  private _authService = inject(AuthService)
  private _snackBar = inject(MatSnackBar)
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
      filter((usuario): usuario is UserModel => !!usuario),
      take(1)).subscribe(usuario=>{
        this.userTaller = usuario.taller
      })
   
  }

  ngOnDestroy(): void {
    this.subscriptionSearchProduct.unsubscribe()
  }
  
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
        this._client_product_service.product.next(this.productData)
        this._snackBar.open('Producto encontrado con exito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
      } else {
        this._snackBar.open('Producto no encontrado', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
      }
    })
    }
    
  } 

  capitalizarTexto(texto: string): string {
  if (!texto) return '';
  return texto
    .trim()
    .toLowerCase()
    .split(/\s+/) 
    .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
    .join(' ')
}
}
