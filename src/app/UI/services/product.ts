import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductModel } from '../../../domain/models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  editable: boolean = false
  productForm!: FormGroup
  productos: ProductModel[]=[]

  constructor(
    private _formBuilder: FormBuilder
  ){
    this.productFormInit()
  }

  productFormInit(){
    this.productForm = this._formBuilder.group({
      marca: ['',[Validators.required]],
      modelo: ['',[Validators.required]]
    })
  }

  editForm(product:ProductModel){
    this.productForm.patchValue(product)
  }

  getAll(): Observable<ProductModel[]>{
      return of(this.productos)
  }
  
  addItem(data: ProductModel):void{
    this.productos.push(data)
  }
}
