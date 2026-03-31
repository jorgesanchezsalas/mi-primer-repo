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
    
        getAll(): Observable<ProductModel[]>{
            return this._repository.getAll()
        }
    
        addProduct(product:ProductModel): void{
            this._repository.addProduct(product)
        }

        updateProduct(modelo:string, product:ProductModel):Promise<any>{
            return this._repository.updateProduct(modelo,product)
        }

        deleteProduct(modelo:string):Promise<any>{
            return this._repository.deleteProduct(modelo)
        }
}