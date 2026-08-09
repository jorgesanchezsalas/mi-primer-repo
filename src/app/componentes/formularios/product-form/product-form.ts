import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { ProductService } from '../../../UI/services/product';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { ProductModel } from '../../../../domain/models/product.model';
import { ReadDocumentService } from '../../../UI/services/read-document.service';
import { UserModel } from '../../../../domain/models/user.model';
import { AuthService } from '../../../UI/services/auth.service';
import { filter, take } from 'rxjs';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm {

  private _productUseCase = inject(ProductUseCase)
  private _productService = inject(ProductService)
  private _data = inject<ProductModel | null>(MAT_DIALOG_DATA,{ optional: true})
  private _authService = inject(AuthService)
  userTaller: string= ''
  isEdit = this._productService.editable
  private _modeloOriginal = ''
  productForm = this._productService.productForm

  constructor(){
    if(!this.isEdit){
      this.productForm.reset()
    }
    this._authService.usuario.pipe(
      filter(usuario=>usuario!==null),
      take(1)).subscribe(usuario=>{
        if(usuario){
          this.userTaller = usuario.taller
        }
      })
    
  }


  addProduct(){
    if(this.userTaller){
      const product: ProductModel = {
        marca: this.productForm.value.marca,
        modelo: this.productForm.value.modelo
      }
      if(this.isEdit){
        this._productUseCase.updateProduct(this.userTaller,product.modelo,product).then(()=>{
          alert('Modelo Actualizado')
        })
      } else {
        this._productUseCase.addProduct(this.userTaller,product).then(()=>{
        alert('Modelo Adicionado')
        this.productForm.reset()
      })
      }
    }
    
    
  }
  
}
