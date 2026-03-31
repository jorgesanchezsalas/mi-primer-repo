import { Injectable } from "@angular/core";
import { RecepcionRepository } from "../repositories/recepcion.repository";
import { Observable } from "rxjs";
import { RecepcionModel } from "../models/recepcion.model";


@Injectable({
    providedIn: 'root'
})

export class RecepcionUseCase{
    constructor(
        private _repository: RecepcionRepository
    ){}
    
    getAll(): Observable<RecepcionModel[]>{
        return this._repository.getAll()
    }

    getAllPendiente(): Observable<RecepcionModel[]>{
        return this._repository.getAllPendientes()
    }

    getAllNoReparados(): Observable<RecepcionModel[]>{
        return this._repository.getAllNoReparados()
    }

    getAllReparados(): Observable<RecepcionModel[]>{
        return this._repository.getAllReparados()
    }

    addRecepcion(recepcion:RecepcionModel): void{
        this._repository.addRecepcion(recepcion)
    }  

}