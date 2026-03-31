import { Observable } from "rxjs";
import { ProductModel } from "../models/product.model";



export abstract class ProductRepository {
    abstract getAll(): Observable<ProductModel[]>
    abstract addProduct(product:ProductModel): Promise<any>
    abstract updateProduct(modelo:string, product:ProductModel): Promise<any>
    abstract deleteProduct(modelo:string):Promise<any>
}