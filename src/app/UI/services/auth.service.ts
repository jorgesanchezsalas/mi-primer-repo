import { computed, inject, Injectable, Signal, signal } from '@angular/core';
import { Auth, authState, GoogleAuthProvider, signInWithPopup, signOut } from '@angular/fire/auth';
import { combineLatest, filter, firstValueFrom, map, of, shareReplay, startWith, switchMap } from 'rxjs';
import { UserModel } from '../../../domain/models/user.model';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { doc, docData, Firestore } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _auth = inject(Auth);
  private _db = inject(Firestore);
  private router = inject(Router);
  usuarioSignal = signal<UserModel | null | undefined>(null);
  usuarioComputed = computed(() => this.usuarioSignal());

  readonly usuario = authState(this._auth).pipe(
    switchMap((fbUser) => {
      if (!fbUser || !fbUser.email) return of(null);

      const adminRef = doc(this._db, 'administradores', fbUser.email);
      const userRef = doc(this._db, 'usuarios', fbUser.email);

      return combineLatest([docData(adminRef), docData(userRef)]).pipe(
        map(([adminData, userData]) => {
          const data = adminData || userData;

          if (!data) return null;

          return {
            ...(data as UserModel),
          };
        }),
        startWith(undefined),
      );
    }),
    startWith(undefined),
    shareReplay({ bufferSize: 1, refCount: true }),
    //shareReplay(1)
  );

  getUsuario() {
    this.usuario.subscribe((res) => {
      this.usuarioSignal.set(res);
    });
  }

  user = toSignal(this.usuario, { initialValue: undefined });

  async loginWithGoogle(): Promise<void> {
    const provider = new GoogleAuthProvider();
    const credential = await signInWithPopup(this._auth, provider);
    if (credential.user) {
      await firstValueFrom(
        this.usuario.pipe(filter((u): u is UserModel => !!u)),
      );
    }
  }

  async logOut() {
    await signOut(this._auth);
    await firstValueFrom(this.usuario.pipe(filter((u) => u === null)));
    await this.router.navigateByUrl('/login');
  }
}
