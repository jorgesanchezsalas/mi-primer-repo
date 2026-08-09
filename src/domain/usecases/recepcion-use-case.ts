import { Injectable } from "@angular/core";
import { RecepcionRepository } from "../repositories/recepcion.repository";
import { Observable } from "rxjs";
import { RecepcionModel } from "../models/recepcion.model";
import { EntregadosModel } from "../models/entregados.model";


@Injectable({
    providedIn: 'root'
})

export class RecepcionUseCase{
    constructor(
        private _repository: RecepcionRepository
    ){}
    
    getAll(taller:string): Observable<RecepcionModel[]>{
        return this._repository.getAll(taller)
    }

    getAllPendiente(taller:string): Observable<RecepcionModel[]>{
        return this._repository.getAllPendientes(taller)
    }

    getAllNoReparados(taller:string): Observable<RecepcionModel[]>{
        return this._repository.getAllNoReparados(taller)
    }

    getAllReparados(taller:string): Observable<RecepcionModel[]>{
        return this._repository.getAllReparados(taller)
    }

    getAllEntregados(taller:string): Observable<EntregadosModel[]>{
        return this._repository.getAllEntregados(taller)
    }

    getAllReparacion(taller:string): Observable<RecepcionModel[]>{
        return this._repository.getAllReparacion(taller)
    }

    getAllByEntrega(taller:string): Observable<RecepcionModel[]>{
        return this._repository.getAllByEntrega(taller)
    }

    getAllEntregadosByFecha(taller:string,fecha: number): Observable<EntregadosModel[]>{
        return this._repository.getAllEntredadosByFecha(taller,fecha)
    }

    getAllEntregadosEntreFecha(taller:string,fechaInicio:number,fechaFin:number): Observable<EntregadosModel[]>{
        return this._repository.getAllEntregadosEntreFecha(taller,fechaInicio,fechaFin)
    }

    addRecepcion(taller:string,recepcion:RecepcionModel): Promise<any>{
        return this._repository.addRecepcion(taller,recepcion)
    }

    addRecepcionEntregado(taller:string,entregados: EntregadosModel):void{
        return this._repository.addRecepcionEntregado(taller,entregados)
    }

}