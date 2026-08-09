import { Injectable } from "@angular/core"
import { BehaviorSubject, catchError, from, map, Observable, of } from "rxjs";
import { ProductRepository } from "../../../domain/repositories/product.repository";
import { ProductModel } from "../../../domain/models/product.model";
import { collection, deleteDoc, doc, Firestore, getDoc, onSnapshot, query, setDoc, where } from "@angular/fire/firestore";



@Injectable({
    providedIn: 'root'
})

export class ProductImplement extends ProductRepository{
    
   constructor(
        private _db: Firestore
   ){
        super()
   }

    productos = new BehaviorSubject<ProductModel[]>([])
    producto = new BehaviorSubject<ProductModel|null>(null)

    override getAll(taller:string): Observable<ProductModel[]> {
        const refProductos = collection(this._db,'talleres',taller,'productos')
        onSnapshot(refProductos, (datos)=>{
            this.productos.next(
                datos.docs.map(productos=>{
                    return productos.data() as ProductModel
                })
            )
        },
        (error) => {
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
        } else {
          console.error('Error en snapshot:', error);
        }
      }
        )

        return this.productos
    }
    override addProduct(taller:string,product: ProductModel): Promise<any> {
        const docRef = doc(this._db,'talleres',taller, 'productos',product.modelo)
        return setDoc(docRef,product)
    }

    override updateProduct(taller:string,modelo: string, product: ProductModel): Promise<any> {
        const docRef = doc(this._db,'talleres',taller,'productos',modelo)
        return setDoc(docRef,product)
    }
    override deleteProduct(taller:string,modelo: string): Promise<any> {
        const docRef = doc(this._db,'talleres',taller,'productos',modelo)
        return deleteDoc(docRef)
    }

    override searchProductByModel(taller:string,modelo: string): Observable<ProductModel | null> {
        const docRef = doc(this._db,'talleres',taller,'productos', modelo)
        return from(getDoc(docRef)).pipe(
            map((snapshot)=>{
                if(snapshot.exists()){
                    return snapshot.data() as ProductModel
                } else {
                    return null
                }
            }),
            catchError((error) => {
                    // Captura de errores de permisos o de red de forma limpia
                    if (error.code === 'permission-denied') {
                      console.error(
                        'Error: No tienes permisos para acceder a esta colección.',
                        error.message,
                      );
                    } else {
                      console.error('Error al obtener el cliente:', error);
                    }
                    // Si hay un error, devolvemos null para que la app no se rompa
                    return from([null]);
                  }),
        )
        /*
        onSnapshot(docRef,(data)=>{
            if(data.exists()){
                const productData = data.data() as ProductModel
                this.producto.next(productData)
            } else{
                this.producto.next(null)
            }
        },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      }
    )

        return this.producto.asObservable()*/
    }

    override searchProductByMarca(taller: string, marca: string): Observable<ProductModel[]> {
        const docRef = collection(this._db,'talleres',taller,'productos')
        const q = query(docRef,where('marca','==', marca))
        onSnapshot(q,(datos)=>{
            this.productos.next(
                datos.docs.map(datos=>{
                    return datos.data() as ProductModel
                })
            )
        },
        (error) => {
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
        } else {
          console.error('Error en snapshot:', error);
        }
      }
    )
        return this.productos.asObservable()
    }
}