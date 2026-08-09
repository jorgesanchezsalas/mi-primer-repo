import { computed, inject, Injectable, Signal, signal } from '@angular/core';
import { Auth, authState, getAuth, GoogleAuthProvider, signInWithPopup, signOut, user, User } from '@angular/fire/auth';
import { BehaviorSubject, combineLatest, from, map, Observable, of, shareReplay, switchMap } from 'rxjs';
import { AuthModel } from '../../../domain/models/auth.model';
import { AuthUseCase } from '../../../domain/usecases/auth-use-case';
import { UserModel } from '../../../domain/models/user.model';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { doc, docData, Firestore } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _auth = inject(Auth)
  private _db = inject(Firestore)
  usuarioSignal = signal<UserModel|null>(null)
  usuarioComputed = computed(()=>this.usuarioSignal())

  readonly usuario = authState(this._auth).pipe(
    switchMap(fbUser => {
      if(!fbUser || !fbUser.email) return of(null)
      
      const adminRef = doc(this._db,'administradores',fbUser.email)
      const userRef = doc(this._db,'usuarios',fbUser.email)

      return combineLatest([
        docData(adminRef),
        docData(userRef)
      ]).pipe(
        map(([adminData, userData])=>{
          const data = adminData || userData

          if(!data) return null

          return {
            ...data as UserModel
          }
        })
      )
    }),
    shareReplay(1)
  )

  getUsuario(){
    this.usuario.subscribe(res=>{
      this.usuarioSignal.set(res)
    })
  }

  async loginWithGoogle(){
    const provider = new GoogleAuthProvider()
    return await signInWithPopup(this._auth, provider)
  }
   
  async logOut(){
    await signOut(this._auth)
  }
  
  
  
  
  /*-----
  private _auth = inject(Auth)
  private _router = inject(Router)

  usuario: Observable<User|null> = user(this._auth)
  isLogin = signal<boolean>(false)
  provider = new GoogleAuthProvider()

  constructor(){
    this.usuario.subscribe(user=>{
      this.isLogin.set(!!user)
    })
  }

  

  loginGoogle(){
    const auth = getAuth();
    this.isLogin.set(true)
    signInWithPopup(auth, this.provider)
    .then((result) => {
      // This gives you a Google Access Token. You can use it to access the Google API.
      //const credential = GoogleAuthProvider.credentialFromResult(result);
      //const token = credential.accessToken;
      // The signed-in user info.
      const user = result.user;
      // IdP data available using getAdditionalUserInfo(result)
      // ...
    }).catch((error) => {
      // Handle Errors here.
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = GoogleAuthProvider.credentialFromError(error);
      // ...
    });
  }

  logOut(): Observable<void>{
    return from(signOut(this._auth))
  }
----------
  */
/*
  loginGoogle(): Observable<any>{
    this.isLogin.set(true)
    this.provider.setCustomParameters({prompt: 'select_account'})

    return from(signInWithPopup(this._auth,this.provider))
  }
*/
  
  /*
  isLogin = signal<boolean>(false)
  
  provider = new GoogleAuthProvider();
  private _auth = inject(Auth)
  user$: Observable<User|null> = user(this._auth)
  constructor(
    private _router: Router,
  ) { 
  }

  

  logout(){
    const auth = getAuth();
    this.isLogin.set(false)
    signOut(auth).then(() => {
      // Sign-out successful.
      this._router.navigate([''])
    }).catch((error) => {
      // An error happened.
    });
  }
*/
}
