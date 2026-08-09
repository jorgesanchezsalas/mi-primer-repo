import { Injectable } from "@angular/core";
import { GatosRepository } from "../../../domain/repositories/gastos.repository";
import { BehaviorSubject, Observable } from "rxjs";
import { GastosModel, GastosModelId } from "../../../domain/models/gastos.model";
import { collection, doc, Firestore, onSnapshot, setDoc } from "@angular/fire/firestore";

@Injectable({
    providedIn: 'root'
})

export class GastosImplementation extends GatosRepository{
    gastos = new BehaviorSubject<GastosModelId[]>([])
    constructor(private _db: Firestore){
        super()
    }
    override addGastos(taller: string, data: GastosModel): Promise<void> {
        const refGastos = doc(this._db,'talleres',taller,'gastos',data.fecha.toString())
        return setDoc(refGastos,data)
    }
    override getAll(taller: string): Observable<GastosModelId[]> {
        const refGastos = collection(this._db,'talleres',taller,'gastos')
        onSnapshot(refGastos,data =>{
            this.gastos.next(
                data.docs.map(res=>{
                    return {id:res.id, ...res.data()} as GastosModelId
                })
            )
        })
        return this.gastos.asObservable()
    }
    
}