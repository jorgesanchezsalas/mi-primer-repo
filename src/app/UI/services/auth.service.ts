import { Injectable } from '@angular/core';
import { Auth, getAuth, GoogleAuthProvider, signInWithPopup, signOut, User } from '@angular/fire/auth';
import { BehaviorSubject } from 'rxjs';
import { AuthModel } from '../../../domain/models/auth.model';
import { AuthUseCase } from '../../../domain/usecases/auth-use-case';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

   provider = new GoogleAuthProvider();
   authObservable = new BehaviorSubject<User|null>(null)
  constructor(
    private _auth : Auth,
    private _authUseCase : AuthUseCase
  ) { 
    this.setAuth()
  }

  cargo = new BehaviorSubject<AuthModel>({
    nombre: '',
    cargo: ''
  })

  login(){
    const auth = getAuth();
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

  logout(){
    const auth = getAuth();
    signOut(auth).then(() => {
      // Sign-out successful.
    }).catch((error) => {
      // An error happened.
    });
  }

  getAuth(){
    return this.authObservable.asObservable()
  }

  setAuth(){
   this._auth.onAuthStateChanged(res=>{
      this.authObservable.next(res)
    })
  }

  getCargo(){
    this._auth.onAuthStateChanged(res=>{
      if(res?.uid)
      this._authUseCase.readDocument(res.uid).subscribe(data=>{
        this.cargo.next(data)
    })
    })
    return this.cargo.asObservable()
  }

}
