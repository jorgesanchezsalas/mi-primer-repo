import { Injectable } from "@angular/core";
import { RecepcionRepository } from "../../../domain/repositories/recepcion.repository";
import { ESTADOS, RecepcionModel } from "../../../domain/models/recepcion.model";
import { BehaviorSubject, Observable } from "rxjs";
import { collection, doc, Firestore, onSnapshot, or, orderBy, query, setDoc, where } from "@angular/fire/firestore";
import { EntregadosModel } from "../../../domain/models/entregados.model";


@Injectable({
    providedIn: 'root'
})
export class RecepcionImplement extends RecepcionRepository{
    
    constructor(
        private _db: Firestore
    ){
        super()
    }

    private _recepciones$ = new BehaviorSubject<RecepcionModel[]>([])
    private _estadoReparado = new BehaviorSubject<RecepcionModel[]>([])
    private _estadoReparacion = new BehaviorSubject<RecepcionModel[]>([])
    private _estadoNoReparado = new BehaviorSubject<RecepcionModel[]>([])
    private _estadoPendiente = new BehaviorSubject<RecepcionModel[]>([])
    private _estadoEntregado = new BehaviorSubject<EntregadosModel[]>([])
    private _estadoEntregar = new BehaviorSubject<RecepcionModel[]>([])
    private _entrgadosByFecha = new BehaviorSubject<EntregadosModel[]>([])


    override getAll(taller:string): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'talleres',taller,'recepciones')

        const q = query(refRecepciones,where('estado','==',ESTADOS.REPARADO))

        onSnapshot(q, (snapshot)=>{
            this._recepciones$.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
            )
        },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      }
    )

        return this._recepciones$
    }

    override getAllPendientes(taller:string): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'talleres',taller,'recepciones')
        const q = query(refRecepciones,where('estado','==',ESTADOS.PENDIENTE),orderBy('fecha','asc'))

        onSnapshot(q, (snapshot)=>{
            this._estadoPendiente.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
            )
        },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      })
        return this._estadoPendiente
    }
    override getAllNoReparados(taller:string): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'talleres',taller,'recepciones')
        const q = query(refRecepciones,where('estado','==',ESTADOS.NO_REPARADO))

        onSnapshot(q, (snapshot)=>{
            this._estadoNoReparado.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
            )
        },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      }
    )
        return this._estadoNoReparado
    }

    override getAllReparados(taller:string): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'talleres',taller,'recepciones')
        const q = query(refRecepciones,where('estado','==',ESTADOS.REPARADO))

        onSnapshot(q, (snapshot)=>{
            this._estadoReparado.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
            )
        },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      }
        )
        return this._estadoReparado
    }

    override getAllReparacion(taller: string): Observable<RecepcionModel[]> {
      const refRecepciones = collection(this._db,'talleres',taller,'recepciones')
      const q = query(refRecepciones, where('estado','==',ESTADOS.REPARACION))

      onSnapshot(q,(snapshot)=>{
        this._estadoReparacion.next(
          snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
        )
      },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      })
      return this._estadoReparacion
    }

    override getAllByEntrega(taller: string): Observable<RecepcionModel[]> {
      const refRecepciones = collection(this._db,'talleres',taller,'recepciones')
      const q = query(refRecepciones,or(where('estado','==',ESTADOS.REPARADO),where('estado','==',ESTADOS.NO_REPARADO)))

      onSnapshot(q,(snapshot)=>{
        this._estadoEntregar.next(
          snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
        )
      },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      })
      return this._estadoEntregar
    }

    override getAllEntregados(taller:string): Observable<EntregadosModel[]> {
        const refRecepciones = collection(this._db,'talleres',taller,'entregados')
        const q = query(refRecepciones,where('estado','==',ESTADOS.ENTREGADO))

        onSnapshot(q, 
        (snapshot)=>{
            this._estadoEntregado.next(
                snapshot.docs.map(docSnap => docSnap.data() as EntregadosModel)
            )
        },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      }
    )
        return this._estadoEntregado.asObservable()

    }

    override getAllEntredadosByFecha(taller:string,fecha: number): Observable<EntregadosModel[]> {
        const refEntregados = collection(this._db,'talleres',taller,'entregados')
        const q = query(refEntregados,where('fechaEntregado','>=',fecha))
        onSnapshot(q, (snapshot)=>{
            this._entrgadosByFecha.next(
                snapshot.docs.map(docSnap => docSnap.data() as EntregadosModel)
            )
        },
        (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
      }
    )

        return this._entrgadosByFecha.asObservable()
    }
  getAllEntregadosEntreFecha(taller: string, fechaInicio: number, fechafin: number): Observable<EntregadosModel[]> {
    const refEntregados = collection(this._db, 'talleres', taller, 'entregados');
    const q = query(
      refEntregados,
      where('fechaEntregado', '>=', fechaInicio),
      where('fechaEntregado', '<=', fechafin)
  );

  
  return new Observable<EntregadosModel[]>((subscriber) => {
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const datos = snapshot.docs.map(docSnap => docSnap.data() as EntregadosModel);
        subscriber.next(datos);
      },
      (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
        subscriber.error(error); 
      }
    );

    return () => {
      unsubscribe();
    };
  });
}
    
    override addRecepcion(taller:string,recepcion: RecepcionModel): Promise<any> {
        const docRef = doc(this._db,'talleres',taller,'recepciones', recepcion.imei+'-'+recepcion.fecha.toString())
        return setDoc(docRef, recepcion)
    }

    override addRecepcionEntregado(taller:string,entregados: EntregadosModel): void {
        const docRef = doc(this._db,'talleres',taller,'entregados', entregados.imei+'-'+entregados.fecha.toString())
        setDoc(docRef, entregados)
    }
}