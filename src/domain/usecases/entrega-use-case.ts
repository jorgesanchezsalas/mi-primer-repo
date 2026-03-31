import { Injectable } from "@angular/core";
import { EntregaRepository } from "../repositories/entrega.repository";
import { Observable } from "rxjs";
import { EntregaModel } from "../models/entrega.model";


@Injectable({
    providedIn: 'root'
})

export class EntregaUseCase{
    constructor(
        private _repository: EntregaRepository
    ){}

    getAll(): Observable<EntregaModel[]>{
        return this._repository.getAll()
    }

    addEntrega(entrega:EntregaModel):void{
        this._repository.addEntrega(entrega)
    }
}