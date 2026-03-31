import { Component, inject, OnInit } from '@angular/core';
import { ProductModel } from '../../../../domain/models/product.model';
import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { MatDialog } from '@angular/material/dialog';
import { ProductForm } from '../../formularios/product-form/product-form';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [],
  templateUrl: './product-table.html',
  styleUrl: './product-table.scss',
})
export class ProductTable implements OnInit{
  
  productos: ProductModel[]=[]
  private _productUseCase = inject(ProductUseCase)
  private _dialog = inject(MatDialog)

  ngOnInit(): void {
    this.getAll()
  }

  getAll(){
    this._productUseCase.getAll().subscribe(res=>{
      this.productos = res;
    })
  }

  updateProduct(product:ProductModel){
    const dialogRef = this._dialog.open(ProductForm, {
      data: product
    })
    dialogRef.afterClosed().subscribe(()=>{
      this.getAll()
    })
  }

  deleteProduct(product:ProductModel){
    const confirmado = confirm(`Seguro que desea eliminar el producto ${product.modelo}`)
    if(!confirmado) return
    this._productUseCase.deleteProduct(product.modelo).then(()=>{
      alert('Producto Eliminado')
      this.getAll()
    })
  }
  
}
