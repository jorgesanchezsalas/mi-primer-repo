import { Injectable } from "@angular/core";
import { GatosRepository } from "../repositories/gastos.repository";
import { Observable } from "rxjs";
import { GastosModel, GastosModelId } from "../models/gastos.model";

@Injectable({
    providedIn: 'root'
})

export class GastosUseCase {
    constructor(private _repository: GatosRepository){
    }
    addGastos(taller: string,data:GastosModel):Promise<void>{
        return this._repository.addGastos(taller,data)
    } 
    getAll(taller: string):Observable<GastosModelId[]>{
        return this._repository.getAll(taller)
    }
}