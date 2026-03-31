import { Component, inject } from '@angular/core';
import { ProductModel } from '../../../../domain/models/product.model';
import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { ProductService } from '../../../UI/services/product';
import { RecepcionService } from '../../../UI/services/recepcion-service';

@Component({
  selector: 'app-product-search-table',
  standalone: true,
  imports: [],
  templateUrl: './product-search-table.html',
  styleUrl: './product-search-table.scss',
})
export class ProductSearchTable {
  productos: ProductModel[]=[]

  private _productUseCase = inject(ProductUseCase)
  private _recepcionService = inject(RecepcionService)

  ngOnInit(): void {
      this.getAll()
    }
  
    getAll(){
      this._productUseCase.getAll().subscribe(res=>{
        this.productos= res
      })
    }
  
    selectProduct(product: ProductModel){
      this._recepcionService.setProduct(product)
    }
}
