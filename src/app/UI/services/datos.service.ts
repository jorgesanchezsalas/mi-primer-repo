import { computed, Injectable, signal } from '@angular/core';
import { ClientUseCase } from '../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../domain/models/client.model';
import { BehaviorSubject } from 'rxjs';
import { ProductModel } from '../../../domain/models/product.model';
import { ProductUseCase } from '../../../domain/usecases/product-use-case';

@Injectable({
  providedIn: 'root'
})
export class DatosService {
  clientes = signal<ClientModel[]>([])
  clientesComputed = computed(()=>this.clientes())
  clientes$ = new BehaviorSubject<ClientModel[]>([])
  productos$ = new BehaviorSubject<ProductModel[]>([])
  constructor(
    private _clientUseCase: ClientUseCase,
    private _productUseCase: ProductUseCase
  ) { }

  getAll(taller:string){
      //if(this.userTaller)
      console.log('taller',taller)
      this._clientUseCase.getAll(taller).subscribe(res=>{
        console.log('clientes',res)
        //this.clientes.set(res)
        this.clientes$.next(res)
      })
      this._productUseCase.getAll(taller).subscribe(res=>{
        this.productos$.next(res)
      })
      
    }

    getClients(){
      this.clientes$.asObservable()
    }

}
