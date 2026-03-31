import { Injectable } from '@angular/core';
import { doc, Firestore, setDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class PruebaService {

  constructor(
    private _db: Firestore
  ) { }

  addClient(){
    const client= {
      nombre: 'jorge',
      carnet: '123546'
    }

    const docref = doc(this._db, 'clientes', client.carnet)
    setDoc(docref,client)
  }
}
