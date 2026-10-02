import { inject, Injectable } from '@angular/core';
import { collection, collectionData, Firestore } from '@angular/fire/firestore';
import { AuthService } from './auth.service';
import { map, Observable, shareReplay } from 'rxjs';
import { ProductModel } from '../../../domain/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ListProductService {
  private firestore = inject(Firestore)
  private authService = inject(AuthService)
  private productsCache$: Observable<ProductModel[]>
  private userTaller: string=''
  constructor() { 
    this.authService.usuario.subscribe(res=>{
      if(res){
        this.userTaller = res.taller
      }
    })

    const productsRef = collection(this.firestore,'talleres',this.userTaller,'productos')
    this.productsCache$ = collectionData(productsRef,{idField: 'id'}).pipe(
      map(data=>data as ProductModel[]),
      shareReplay(1)
    )
  }

  getProduct():Observable<ProductModel[]>{
    return this.productsCache$
  }
}
