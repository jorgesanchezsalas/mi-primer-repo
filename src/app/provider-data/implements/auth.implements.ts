import { inject, Injectable } from "@angular/core";
import { AuthRepository } from "../../../domain/repositories/auth.repository";
import { BehaviorSubject, Observable } from "rxjs";
import { AuthModel } from "../../../domain/models/auth.model";
import { collection, doc, Firestore, onSnapshot } from "@angular/fire/firestore";

@Injectable({
    providedIn: 'root'
})

export class AuthImplementation extends AuthRepository{
    
    dataAuth = new BehaviorSubject<AuthModel>({
        nombre: '',
        cargo: ''
    })
    
    constructor(
        private _db : Firestore
    ){
        super()
    }

    

    override readDocument(id: string): Observable<AuthModel> {
        const refDocument = doc(this._db,'administradores',id)
        onSnapshot(refDocument,(data)=>{
            if(data.exists()){
                this.dataAuth.next(data.data() as AuthModel )
            } else {
                this.dataAuth.next({
                    nombre: '',
                    cargo: ''
                })
            }

        })
        return this.dataAuth.asObservable()
    }
}