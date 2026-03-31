import { Injectable } from "@angular/core";
import { ClientRepository } from "../../../domain/repositories/client.repository";
import { ClientModel } from "../../../domain/models/client.model";
import { BehaviorSubject, Observable, of } from "rxjs";
import { collection, deleteDoc, doc, Firestore, onSnapshot, setDoc } from "@angular/fire/firestore";



@Injectable({
    providedIn: 'root'
})

export class ClientImplement extends ClientRepository{
     
    constructor(
        private _db: Firestore

    ){
        
        super()
    }

    clientes = new BehaviorSubject<ClientModel[]>([])

    override getAll(): Observable<ClientModel[]> {
        const refClientes = collection(this._db,'clientes')
        onSnapshot(refClientes, (datos)=>{
            
           this.clientes.next(
             datos.docs.map(clientes=>{
                return clientes.data() as ClientModel
            })
           ) 
        })
        return this.clientes
    }
    
    override addClient(client: ClientModel): Promise<any> {
        const docRef = doc(this._db,'clientes', client.carnet)
        return setDoc(docRef,client)
    }

    override updateClient(carnet: string, client: ClientModel): Promise<any> {
        const docRef = doc(this._db,'clientes', carnet)
        return setDoc(docRef, client)
    }
    override deleteClient(carnet: string): Promise<any> {
        const docRef = doc(this._db, 'clientes', carnet)
        return deleteDoc(docRef)
    }
}