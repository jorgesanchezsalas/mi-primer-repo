import { Injectable } from '@angular/core';
import { ClientRepository } from '../../../domain/repositories/client.repository';
import { ClientModel } from '../../../domain/models/client.model';
import { BehaviorSubject, catchError, from, map, Observable, of } from 'rxjs';
import {
  collection,
  deleteDoc,
  doc,
  Firestore,
  getDoc,
  onSnapshot,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class ClientImplement extends ClientRepository {
  constructor(private _db: Firestore) {
    super();
  }

  clientes = new BehaviorSubject<ClientModel[]>([]);
  cliente = new BehaviorSubject<ClientModel | null>(null);
  clientsByMonth = new BehaviorSubject<ClientModel[]>([]);

  override getAll(taller: string): Observable<ClientModel[]> {
    const refClientes = collection(this._db, 'talleres', taller, 'clientes');
    onSnapshot(
      refClientes,
      (datos) => {
        this.clientes.next(
          datos.docs.map((clientes) => {
            return clientes.data() as ClientModel;
          }),
        );
      },
      (error) => {
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error(
            'Error: No tienes permisos para acceder a esta colección.',
            error.message,
          );
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
        } else {
          console.error('Error en snapshot:', error);
        }
      },
    );
    return this.clientes;
  }

  override getAllClientsByMonth(
    taller: string,
    starMonth: number,
    endMonth: number,
  ): Observable<ClientModel[]> {
    const refClientes = collection(this._db, 'talleres', taller, 'clientes');
    const q = query(
      refClientes,
      where('fechaRegistro', '>=', starMonth),
      where('fechaRegistro', '<=', endMonth),
    );
    onSnapshot(
      q,
      (snapshot) => {
        this.clientsByMonth.next(
          snapshot.docs.map((docSnap) => docSnap.data() as ClientModel),
        );
      },
      (error) => {
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error(
            'Error: No tienes permisos para acceder a esta colección.',
            error.message,
          );
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
        } else {
          console.error('Error en snapshot:', error);
        }
      },
    );

    return this.clientsByMonth.asObservable();
  }

  override addClient(taller: string, client: ClientModel): Promise<any> {
    const docRef = doc(this._db, 'talleres', taller, 'clientes', client.carnet);
    return setDoc(docRef, client);
  }

  override updateClient(
    taller: string,
    carnet: string,
    client: ClientModel,
  ): Promise<any> {
    const docRef = doc(this._db, 'talleres', taller, 'clientes', carnet);
    return setDoc(docRef, client);
  }
  override deleteClient(taller: string, carnet: string): Promise<any> {
    const docRef = doc(this._db, 'talleres', taller, 'clientes', carnet);
    return deleteDoc(docRef);
  }

  override searchClientByCi(
    taller: string,
    carnet: string,
  ): Observable<ClientModel | null> {
    const docRef = doc(this._db, 'talleres', taller, 'clientes', carnet);
    return from(getDoc(docRef)).pipe(
      map((snapshot) => {
        if (snapshot.exists()) {
          // Si existe, retornamos el cliente formateado
          return snapshot.data() as ClientModel;
        } else {
          // Si no existe, retornamos null
          return null;
        }
      }),
      catchError((error) => {
        // Captura de errores de permisos o de red de forma limpia
        if (error.code === 'permission-denied') {
          console.error(
            'Error: No tienes permisos para acceder a esta colección.',
            error.message,
          );
        } else {
          console.error('Error al obtener el cliente:', error);
        }
        // Si hay un error, devolvemos null para que la app no se rompa
        return from([null]);
      }),
    );
    /*
        onSnapshot(docRef,(data)=>{
            if(data.exists()){
                const clientData = data.data() as ClientModel
                this.cliente.next(clientData)
            } else {
                this.cliente.next(null)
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
      }
    )
        return this.cliente.asObservable()*/
  }
}
