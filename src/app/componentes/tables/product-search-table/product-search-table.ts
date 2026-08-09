import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ProductModel } from '../../../../domain/models/product.model';
import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { ProductService } from '../../../UI/services/product';
import { RecepcionService } from '../../../UI/services/recepcion-service';
import { Subscription } from 'rxjs';
import { ReadDocumentService } from '../../../UI/services/read-document.service';
import { UserModel } from '../../../../domain/models/user.model';

@Component({
  selector: 'app-product-search-table',
  standalone: true,
  imports: [],
  templateUrl: './product-search-table.html',
  styleUrl: './product-search-table.scss',
})
export class ProductSearchTable implements OnInit, OnDestroy{
  productos: ProductModel[]=[]
  subscriptionGetAll = Subscription.EMPTY
  
  private _productUseCase = inject(ProductUseCase)
  private _recepcionService = inject(RecepcionService)
  private _readDocumentService = inject(ReadDocumentService)
  userTaller: UserModel|null=null

  ngOnInit(): void {
      //this.getAll()
      this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetAll.unsubscribe()
  }

  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
      this.getAll()
    })
  }

  getAll(){
    if(this.userTaller)
    this.subscriptionGetAll = this._productUseCase.getAll(this.userTaller.taller).subscribe(res=>{
       this.productos= res
    })
  }
  
  selectProduct(product: ProductModel){
    this._recepcionService.setProduct(product)
  }
}
