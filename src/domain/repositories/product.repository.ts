import { Observable } from "rxjs";
import { ProductModel } from "../models/product.model";



export abstract class ProductRepository {
    abstract getAll(taller:string): Observable<ProductModel[]>
    abstract addProduct(taller:string,product:ProductModel): Promise<any>
    abstract updateProduct(taller:string,modelo:string, product:ProductModel): Promise<any>
    abstract deleteProduct(taller:string,modelo:string):Promise<any>
    abstract searchProductByModel(taller:string,modelo:string): Observable<ProductModel|null>
    abstract searchProductByMarca(taller:string,marca:string): Observable<ProductModel[]>
}