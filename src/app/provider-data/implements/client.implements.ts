import { Injectable } from '@angular/core';
import { ClientRepository } from '../../../domain/repositories/client.repository';
import { ClientModel } from '../../../domain/models/client.model';
import { BehaviorSubject, catchError, from, map, Observable } from 'rxjs';
import { collection, deleteDoc, doc, Firestore, getDoc, onSnapshot, query, setDoc, where } from '@angular/fire/firestore';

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
        if (error.code === 'permission-denied') {
          console.error(
            'Error: No tienes permisos para acceder a esta colección.',
            error.message,
          );
          
        } else {
          console.error('Error en snapshot:', error);
        }
      },
    );
    return this.clientes;
  }

  override getAllClientsByMonth(taller: string, starMonth: number, endMonth: number): Observable<ClientModel[]> {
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
        if (error.code === 'permission-denied') {
          console.error(
            'Error: No tienes permisos para acceder a esta colección.',
            error.message,
          );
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

  override updateClient(taller: string, carnet: string, client: ClientModel): Promise<any> {
    const docRef = doc(this._db, 'talleres', taller, 'clientes', carnet);
    return setDoc(docRef, client);
  }
  
  override deleteClient(taller: string, carnet: string): Promise<any> {
    const docRef = doc(this._db, 'talleres', taller, 'clientes', carnet);
    return deleteDoc(docRef);
  }
 

  override searchClientByCi(taller: string, carnet: string): Observable<ClientModel | null> {
    const docRef = doc(this._db, 'talleres', taller, 'clientes', carnet);
    return from(getDoc(docRef)).pipe(
      map((snapshot) => {
        if (snapshot.exists()) {
          return snapshot.data() as ClientModel;
        } else {
          return null;
        }
      }),
      catchError((error) => {
        // Captura de errores
        if (error.code === 'permission-denied') {
          console.error(
            'Error: No tienes permisos para acceder a esta colección.',
            error.message,
          );
        } else {
          console.error('Error al obtener el cliente:', error);
        }
        return from([null]);
      }),
    );
  }
}
