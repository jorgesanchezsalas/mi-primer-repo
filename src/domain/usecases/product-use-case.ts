import { Observable } from "rxjs"
import { ProductModel } from "../models/product.model"
import { ProductRepository } from "../repositories/product.repository"
import { Injectable } from "@angular/core"



@Injectable({
    providedIn: 'root'
})

export class ProductUseCase{
    constructor(
            private _repository: ProductRepository
        ){}
    
        getAll(taller:string): Observable<ProductModel[]>{
            return this._repository.getAll(taller)
        }
    
        addProduct(taller:string,product:ProductModel): Promise<any>{
            return this._repository.addProduct(taller,product)
        }

        updateProduct(taller:string,modelo:string, product:ProductModel):Promise<any>{
            return this._repository.updateProduct(taller,modelo,product)
        }

        deleteProduct(taller:string,modelo:string):Promise<any>{
            return this._repository.deleteProduct(taller,modelo)
        }

        searchProductByModel(taller:string,modelo:string): Observable<ProductModel|null>{
            return this._repository.searchProductByModel(taller,modelo) 
        }
        searchProductByMarca(taller:string,marca:string): Observable<ProductModel[]>{
            return this._repository.searchProductByMarca(taller,marca)
        }
}