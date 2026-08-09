import { Injectable } from "@angular/core";
import { RecepcionRepository } from "../../../domain/repositories/recepcion.repository";
import { ESTADOS, RecepcionModel } from "../../../domain/models/recepcion.model";
import { BehaviorSubject, Observable } from "rxjs";
import { collection, doc, Firestore, onSnapshot, or, orderBy, Query, query, setDoc, where } from "@angular/fire/firestore";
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
    private _entrgadosEntreFecha = new BehaviorSubject<EntregadosModel[]>([])

    override getAll(taller:string): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'talleres',taller,'recepciones')

        const q = query(refRecepciones,where('estado','==',ESTADOS.REPARADO))

        onSnapshot(q, (snapshot)=>{
            this._recepciones$.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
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
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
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
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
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
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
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
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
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
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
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
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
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
        // --- AQUÍ SE CAPTURA EL ERROR DE PERMISOS ---
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
          // Opcional: Mostrar mensaje al usuario (ej. con toastr o snackbar)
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

  // Retornamos un nuevo Observable personalizado e independiente
  return new Observable<EntregadosModel[]>((subscriber) => {
    
    // Iniciamos la escucha en tiempo real de Firebase
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const datos = snapshot.docs.map(docSnap => docSnap.data() as EntregadosModel);
        // Enviamos los datos exclusivamente a quien se suscribió a ESTA llamada
        subscriber.next(datos);
      },
      (error) => {
        if (error.code === 'permission-denied') {
          console.error('Error: No tienes permisos para acceder a esta colección.', error.message);
        } else {
          console.error('Error en snapshot:', error);
        }
        subscriber.error(error); // Notificamos el error al flujo
      }
    );

    // REGLA DE ORO: Cuando el componente se desascriba (.unsubscribe()),
    // Angular ejecutará automáticamente esta función para apagar el listener de Firebase.
    return () => {
      console.log('🛑 Listener de Firebase apagado para el rango:', fechaInicio, 'a', fechafin);
      unsubscribe();
    };
  });
}
    /*
    override getAllEntregadosEntreFecha(taller:string,fechaInicio: number, fechafin: number): Observable<EntregadosModel[]> {
        const refEntregados = collection(this._db,'talleres',taller,'entregados')
        const q = query(refEntregados,where('fechaEntregado','>=',fechaInicio),where('fechaEntregado','<=',fechafin))
        onSnapshot(q, (snapshot)=>{
            this._entrgadosEntreFecha.next(
                snapshot.docs.map(docSnap => docSnap.data() as EntregadosModel)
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

        return this._entrgadosEntreFecha.asObservable()
    }
    */
    override addRecepcion(taller:string,recepcion: RecepcionModel): Promise<any> {
        const docRef = doc(this._db,'talleres',taller,'recepciones', recepcion.imei+'-'+recepcion.fecha.toString())
        return setDoc(docRef, recepcion)
    }

    override addRecepcionEntregado(taller:string,entregados: EntregadosModel): void {
        const docRef = doc(this._db,'talleres',taller,'entregados', entregados.imei+'-'+entregados.fecha.toString())
        setDoc(docRef, entregados)
    }
}