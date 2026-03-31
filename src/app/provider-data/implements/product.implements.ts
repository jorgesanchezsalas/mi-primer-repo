import { Injectable } from "@angular/core"
import { BehaviorSubject, Observable, of } from "rxjs";
import { ProductRepository } from "../../../domain/repositories/product.repository";
import { ProductModel } from "../../../domain/models/product.model";
import { collection, deleteDoc, doc, Firestore, onSnapshot, setDoc } from "@angular/fire/firestore";



@Injectable({
    providedIn: 'root'
})

export class ProductImplement extends ProductRepository{
    
    /*productos: ProductModel[]=[
        {
            marca: 'Samsung',
            modelo: 'A25'
        },
        {
            
            marca: 'Xiaomi',
            modelo: 'Note15'
        },
        {
            marca: 'Tecno',
            modelo: 'Spark6'
        }
    ]*/
   constructor(
        private _db: Firestore
   ){
        super()
   }

    productos = new BehaviorSubject<ProductModel[]>([])

    override getAll(): Observable<ProductModel[]> {
        const refProductos = collection(this._db,'productos')
        onSnapshot(refProductos, (datos)=>{
            this.productos.next(
                datos.docs.map(productos=>{
                    return productos.data() as ProductModel
                })
            )
        })

        return this.productos
    }
    override addProduct(product: ProductModel): Promise<any> {
        const docRef = doc(this._db, 'productos',product.modelo)
        return setDoc(docRef,product)
    }

    override updateProduct(modelo: string, product: ProductModel): Promise<any> {
        const docRef = doc(this._db,'productos',modelo)
        return setDoc(docRef,product)
    }
    override deleteProduct(modelo: string): Promise<any> {
        const docRef = doc(this._db,'productos',modelo)
        return deleteDoc(docRef)
    }
}