import { Injectable } from "@angular/core";
import { QuotationRepository } from "../../../domain/repositories/quotation.repository";
import { BehaviorSubject, Observable } from "rxjs";
import { QuotationModel } from "../../../domain/models/quotation.model";
import { collection, deleteDoc, doc, Firestore, onSnapshot, query, setDoc, where } from "@angular/fire/firestore";


@Injectable({
    providedIn: 'root'
})

export class QuotationImplement extends QuotationRepository{
    constructor(
        private _db: Firestore
    ){
        super()
    }

    private _quotations = new BehaviorSubject<QuotationModel[]>([])
    private _quotationFecha = new BehaviorSubject<QuotationModel[]>([])
    private _quotationDay = new BehaviorSubject<QuotationModel[]>([])
    override getAll(taller: string): Observable<QuotationModel[]> {
        const refQuotations = collection(this._db,'talleres',taller,'cotizaciones')
        onSnapshot(refQuotations,(datos)=>{
            this._quotations.next(
                datos.docs.map(quotations=>{
                    return quotations.data() as QuotationModel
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
      }
        )
        return this._quotations
    }

    override getAllRecepcionar(taller:string): Observable<QuotationModel[]> {
        const refQuotations = collection(this._db,'talleres',taller,'cotizaciones')
        const q = query(refQuotations,where('recepcionar','==',false))
        onSnapshot(q,(datos)=>{
            this._quotations.next(
                datos.docs.map(cotizacion=>{
                    return cotizacion.data() as QuotationModel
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

        return this._quotations.asObservable()
    }
    /*
    override getAllByFecha(taller: string, fechaStar: number, fechaEnd: number): Observable<QuotationModel[]> {
        const refQuotations = collection(this._db,'talleres',taller,'cotizaciones')
        const q = query(refQuotations, where('fecha','>=',fechaStar),where('fecha','<=',fechaEnd))
        onSnapshot(q,(snapshot)=>{
            this._quotationFecha.next(
                snapshot.docs.map(docSnap => docSnap.data() as QuotationModel)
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

      return this._quotationFecha.asObservable()
    }
    */
   getAllByFecha(taller: string, fechaInicio: number, fechafin: number): Observable<QuotationModel[]> {
  const refCotizaciones = collection(this._db, 'talleres', taller, 'cotizaciones');
  const q = query(
    refCotizaciones,
    where('fecha', '>=', fechaInicio),
    where('fecha', '<=', fechafin)
  );

  return new Observable<QuotationModel[]>((subscriber) => {
    // Escucha directa en tiempo real mediante onSnapshot
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const datos = snapshot.docs.map(docSnap => docSnap.data() as QuotationModel);
        subscriber.next(datos);
      },
      (error) => {
        console.error('Error en snapshot cotizaciones:', error);
        subscriber.error(error);
      }
    );

    // Retorno de limpieza automático al desascribirse
    return () => unsubscribe();
  });
}
    override getAllByEstado(taller: string,fechaStar:number,fechaEnd:number,estado: boolean): Observable<QuotationModel[]> {
        const refQuotations = collection(this._db,'talleres',taller,'cotizaciones')
        const q = query(refQuotations,where('recepcionar','==',estado),where('fecha','>=',fechaStar),where('fecha','<=',fechaEnd))
        onSnapshot(q,(snapshot)=>{
            this._quotationDay.next(
                snapshot.docs.map(docSsanp=>docSsanp.data() as QuotationModel)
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
      return this._quotationDay.asObservable()
    }

    override addQuotation(taller:string, quotation: QuotationModel): Promise<any> {

        const docRef = doc(this._db,'talleres',taller,'cotizaciones',quotation.fecha.toString())
        return setDoc(docRef,quotation)
    }
    /*
    override addQuotation(quotation: QuotationModel): Promise<any> {
        const docRef = doc(this._db,'cotizaciones',quotation.fecha.toString())
        return setDoc(docRef,quotation)
    }*/

    override deleteQuotation(taller:string,id: string): Promise<any> {
        const docRef = doc(this._db,'talleres',taller,'cotizaciones',id)
        return deleteDoc(docRef)
    }

    
}