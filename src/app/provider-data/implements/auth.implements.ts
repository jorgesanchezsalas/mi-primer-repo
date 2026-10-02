import { Injectable } from "@angular/core";
import { AuthRepository } from "../../../domain/repositories/auth.repository";
import { BehaviorSubject, Observable } from "rxjs";
import { AuthModel } from "../../../domain/models/auth.model";
import { doc, Firestore, onSnapshot } from "@angular/fire/firestore";
import { Auth, User } from "@angular/fire/auth";

@Injectable({
    providedIn: 'root'
})

export class AuthImplementation extends AuthRepository{
    authObservable = new BehaviorSubject<User|null>(null)
    dataAuth = new BehaviorSubject<AuthModel>({
        nombre: '',
        cargo: ''
    })
    
    constructor(
        private _db : Firestore,
        private _auth : Auth
    ){
        super()
    }

    override readDocument(id: string, taller:string): Observable<AuthModel> {
        const refDocument = doc(this._db,'talleres',taller,'administradores',id)
        onSnapshot(refDocument,(data)=>{
            if(data.exists()){
                this.dataAuth.next(data.data() as AuthModel )
            } else {
                this.dataAuth.next({
                    nombre: '',
                    cargo: ''
                })
            }

        },
        (error) => {
        // Error de permiso
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      }
    )
        return this.dataAuth.asObservable()
    }

    override getAuth(): Observable<User|null> {
        this._auth.onAuthStateChanged(res=>{
            console.log('auth',res)
            this.authObservable.next(res)
        })
        return this.authObservable.asObservable()
    }
}