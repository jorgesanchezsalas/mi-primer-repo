import { Injectable } from '@angular/core';
import { UserUseCase } from '../../../domain/usecases/user-use-case';
import { UserModel } from '../../../domain/models/user.model';
import { Auth, onAuthStateChanged, Unsubscribe } from '@angular/fire/auth';
import { BehaviorSubject, Subscription } from 'rxjs';
import { CARGOS } from '../core/constantes/constante-cargo';
import { doc, Firestore, onSnapshot } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class ReadDocumentService {
  user = new BehaviorSubject<UserModel|null>(null)
  tecnico = new BehaviorSubject<boolean>(false)
  secretaria = new BehaviorSubject<boolean>(false)
  admin = new BehaviorSubject<boolean>(false)
  userTaller: UserModel|null=null

  private adminSubcription?: Unsubscribe
  private usuarioSubcription?: Subscription 

  constructor(
    private _auth: Auth,
    private _db: Firestore,
    private _userUseCase: UserUseCase,
  ) {
    onAuthStateChanged(_auth,(user)=>{
      if(user){
        const emailSeguro = user.email ?? "";
          this.getUsuario(emailSeguro)
          this.getAdministrador(emailSeguro)
          this.setUsuarioTaller(emailSeguro)
      } else {
        this.limpiarEstado()
      }
    })
  }

  setUsuarioTaller(id: string){
    this.usuarioSubcription?.unsubscribe()
    this.usuarioSubcription = this._userUseCase.readDocument(id).subscribe(res=>{
      this.user.next(res)
    })
  }

  getUsuarioTaller(){    
    return this.user.asObservable()
  }
  
  getUsuario(id: string){
    this.usuarioSubcription?.unsubscribe()
    if(this.userTaller)
    this.usuarioSubcription = this._userUseCase.readDocument(id).subscribe(res=>{
      if(res){
        this.tecnico.next(res.cargo === CARGOS.tecnico)
        this.secretaria.next(res.cargo === CARGOS.secretaria)
      } 
      this.secretaria.next(true)
    })
  }

  getAdministrador(id:string){
    if(this.adminSubcription){
      this.adminSubcription()
    }

    const docRef = doc(this._db,'administradores',id)

    this.adminSubcription = onSnapshot(docRef, (snap)=>{
      this.admin.next(snap.exists())
    })
    
  }

  limpiarEstado(){
    if(this.adminSubcription){
      this.adminSubcription()
      this.adminSubcription = undefined
    }

    if(this.usuarioSubcription){
      this.usuarioSubcription.unsubscribe()
      this.usuarioSubcription = undefined
    }

    this.admin.next(false)
    this.secretaria.next(false)
    this.tecnico.next(false)
  }
  
  getAdmin(){
    return this.admin.asObservable()
  }

  getTecnico(){
    return this.tecnico.asObservable()
  }

  getSecretaria(){
    return this.secretaria.asObservable()
  }

}
