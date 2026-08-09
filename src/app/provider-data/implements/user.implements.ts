import { Injectable } from "@angular/core";
import { UserRepository } from "../../../domain/repositories/user.repository";
import { collection, deleteDoc, doc, Firestore, onSnapshot, query, setDoc, updateDoc, where } from "@angular/fire/firestore";
import { BehaviorSubject, Observable } from "rxjs";
import { UserModel } from "../../../domain/models/user.model";


@Injectable({
    providedIn: 'root'
})

export class UserImplement extends UserRepository{
    
    private noAutorizados = new BehaviorSubject<UserModel[]>([])
    userData = new BehaviorSubject<UserModel|null>(null)
    usuarios = new BehaviorSubject<UserModel[]>([])
    solicitudes = new BehaviorSubject<UserModel[]>([])
    constructor(private _db:Firestore){
        super()
    }
    override readDocument(id: string): Observable<UserModel|null> {
        const refDocument = doc(this._db,'usuarios',id)
        onSnapshot(refDocument,(data)=>{
            if(data.exists()){
                const dataUser = data.data() as UserModel
                this.userData.next(dataUser)
            } else {
                this.userData.next(null)
            }
        },
        (error) => {
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
        } else {
          console.error('Error en snapshot:', error);
        }
      })
        return this.userData.asObservable()
    }

    override addUser(user: UserModel): Promise<any> {
        if(!user.id) console.log('ID datos recibidos',user)
        const docRef = doc(this._db,'usuarios',user.id)
        return setDoc(docRef,user)
    }

    override addSolicitud(user: UserModel): Promise<any> {
        const docRef = doc(this._db,'solicitudes',user.id)
        return setDoc(docRef,user)
    }

    override updateSolicitud(id: string, data: UserModel): Promise<any> {
        const docRef = doc(this._db,'solicitudes',id)
        return updateDoc(docRef,{...data})
    }

    override getAllUsers(taller:string): Observable<UserModel[]> {
            const refUsers = collection(this._db,'usuarios')
            const q = query(refUsers,where('taller','==',taller))
    
            onSnapshot(q, 
            (snapshot)=>{
                this.usuarios.next(
                    snapshot.docs.map(docSnap => docSnap.data() as UserModel)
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
            return this.usuarios.asObservable()
    
        }
    

    /*override getAllUsers(taller:string): Observable<UserModel[]> {
        const refUsuarios = collection(this._db,'usuarios')
        onSnapshot(refUsuarios,(datos)=>{
            this.usuarios.next(
                datos.docs.map(usuarios=>{
                    return usuarios.data() as UserModel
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
      })
        return this.usuarios
    }
    */
    override getAllSolicitudes(): Observable<UserModel[]> {
        const refUsuarios = collection(this._db,'solicitudes')
        const q = query(refUsuarios,where('autorizado','==',false))
        onSnapshot(q,(datos)=>{
            this.solicitudes.next(
                datos.docs.map(usuarios=>{
                    console.log('autorizados----',usuarios.data())
                    return usuarios.data() as UserModel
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
      })
        return this.solicitudes
    }



    override updateAutorizado(id: string): void {
        const refUser = doc(this._db,'usuarios',id)
         updateDoc(refUser,{autorizado:true}).then(()=>{
            console.log('Actualizado')
         })
    }

    override updateUser(id: string, user: UserModel): Promise<any> {
        const docRef = doc(this._db,'usuarios',id)
        return setDoc(docRef,user)
    }

    override deleteUser(carnet: string): Promise<any> {
        const docRef = doc(this._db, 'usuarios', carnet);
        return deleteDoc(docRef);
    }
}