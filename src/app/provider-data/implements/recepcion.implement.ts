import { Injectable } from "@angular/core";
import { RecepcionRepository } from "../../../domain/repositories/recepcion.repository";
import { ESTADOS, RecepcionModel } from "../../../domain/models/recepcion.model";
import { BehaviorSubject, Observable } from "rxjs";
import { collection, doc, Firestore, onSnapshot, Query, query, setDoc, where } from "@angular/fire/firestore";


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
    private _estadoNoReparado = new BehaviorSubject<RecepcionModel[]>([])
    private _estadoPendiente = new BehaviorSubject<RecepcionModel[]>([])

    override getAll(): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'recepciones')

        const q = query(refRecepciones,where('estado','==',ESTADOS.REPARADO))

        onSnapshot(q, (snapshot)=>{
            this._recepciones$.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
            )
        })

        return this._recepciones$
    }

    override getAllPendientes(): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'recepciones')
        const q = query(refRecepciones,where('estado','==',ESTADOS.PENDIENTE))

        onSnapshot(q, (snapshot)=>{
            this._estadoPendiente.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
            )
        })
        console.log('pendientes')
        return this._estadoPendiente
    }
    override getAllNoReparados(): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'recepciones')
        const q = query(refRecepciones,where('estado','==',ESTADOS.NO_REPARADO))

        onSnapshot(q, (snapshot)=>{
            this._estadoNoReparado.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
            )
        })
        console.log('No Reparado')
        return this._estadoNoReparado
    }
    override getAllReparados(): Observable<RecepcionModel[]> {
        const refRecepciones = collection(this._db,'recepciones')
        const q = query(refRecepciones,where('estado','==',ESTADOS.REPARADO))

        onSnapshot(q, (snapshot)=>{
            this._estadoReparado.next(
                snapshot.docs.map(docSnap => docSnap.data() as RecepcionModel)
            )
        })
        console.log('Reparado')
        return this._estadoReparado
    }

    override addRecepcion(recepcion: RecepcionModel): void {
        const docRef = doc(this._db,'recepciones', recepcion.imei+'-'+recepcion.fecha.toString())
        setDoc(docRef, recepcion)
    }
}