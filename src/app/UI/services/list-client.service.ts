import { inject, Injectable } from '@angular/core';
import { collection, collectionData, Firestore } from '@angular/fire/firestore';
import { map, Observable, shareReplay } from 'rxjs';
import { ClientModel } from '../../../domain/models/client.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ListClientService {
  private firestore = inject(Firestore)
  private authService = inject(AuthService)
  private clientsCache$: Observable<ClientModel[]>
  private userTaller: string=''
  constructor() {
    this.authService.usuario.subscribe(res=>{
      if(res){
        this.userTaller = res.taller
      }
    })
    const clientsRef = collection(this.firestore,'talleres',this.userTaller,'clientes')
    this.clientsCache$ = collectionData(clientsRef,{idField: 'id'}).pipe(
      map(data => data as ClientModel[]),
      shareReplay(1)
    )
  }

  getClientes(): Observable<ClientModel[]>{
    return this.clientsCache$;
  }
}
