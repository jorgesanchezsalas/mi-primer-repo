import { Injectable } from "@angular/core";
import { TechnicalRepository } from "../../../domain/repositories/technical.repository";
import { collection, deleteDoc, doc, Firestore, onSnapshot, setDoc } from "@angular/fire/firestore";
import { BehaviorSubject, Observable } from "rxjs";
import { TechnicalModel } from "../../../domain/models/technical.model";


@Injectable({
    providedIn: 'root'
})

export class TechnicalImplement extends TechnicalRepository{
    constructor(
        private _db: Firestore
    ){
        super()
    }
    tecnicos = new BehaviorSubject<TechnicalModel[]>([])
    tecnico = new BehaviorSubject<TechnicalModel|null>(null)
    
    override getAll(taller:string): Observable<TechnicalModel[]> {
        const refTecnicos = collection(this._db,'talleres',taller,'tecnicos')
        onSnapshot(refTecnicos, (datos)=>{
            this.tecnicos.next(
                datos.docs.map(tecnicos=>{
                    return tecnicos.data() as TechnicalModel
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
        return this.tecnicos
    }
    override addTechnical(taller:string,technical: TechnicalModel): Promise<any> {
        const docRef = doc(this._db,'talleres',taller,'tecnicos',technical.carnet)
        return setDoc(docRef,technical)
    }
    override updateTechnical(taller:string,carnet: string, technical: TechnicalModel): Promise<any> {
        const docRef = doc(this._db,'talleres',taller,'tecnicos',carnet)
        return setDoc(docRef,technical)
    }
    override deleteTechnical(taller:string,carnet: string): Promise<any> {
        const docRef = doc(this._db,'talleres',taller,'tecnicos',carnet)
        return deleteDoc(docRef)
    }
    override searchTechnicalByCi(taller:string,carnet: string): Observable<TechnicalModel | null> {
        const docRef = doc(this._db,'talleres',taller, 'tecnicos', carnet)
        onSnapshot(docRef,(data)=>{
            if(data.exists()){
                const tecnicoData = data.data() as TechnicalModel
                this.tecnico.next(tecnicoData)
            } else {
                this.tecnico.next(null)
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
      })
        return this.tecnico.asObservable()
    }

}