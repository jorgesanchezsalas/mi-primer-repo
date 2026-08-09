import { inject, Injectable, signal } from '@angular/core';
import { ClientModel } from '../../../domain/models/client.model';
import { ProductModel } from '../../../domain/models/product.model';
import { ClientUseCase } from '../../../domain/usecases/client-use-case';
import { ProductUseCase } from '../../../domain/usecases/product-use-case';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientProductService {

  client = new BehaviorSubject<ClientModel|null>(null)
  product = new BehaviorSubject<ProductModel|null>(null)
  clientSignal = signal<ClientModel|null>(null)

  clientNormal: ClientModel|null = null

  constructor() { }

  getClient(){
    return this.client.asObservable()
  }

  getProduct(){
    return this.product.asObservable()
  }
}
