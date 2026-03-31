import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { ProductService } from '../../../UI/services/product';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { ProductModel } from '../../../../domain/models/product.model';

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
  isEdit = false
  private _modeloOriginal = ''
  productForm = this._productService.productForm

  constructor(){
    this._productService.productFormInit()
    if(this._data){
      this.isEdit = true
      this._modeloOriginal = this._data.modelo
      this.productForm.patchValue(this._data)
    }
  }

  addProduct(){
    this._productUseCase.addProduct(this.productForm.value)
  }

  updateProduct(){
    this._productUseCase.updateProduct(this._modeloOriginal,this.productForm.value).then(()=>{
      alert('Producto actualizado')
    })
  }
  
}
