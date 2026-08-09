import { Injectable } from "@angular/core";
import { TechnicalRepository } from "../repositories/technical.repository";
import { Observable } from "rxjs";
import { TechnicalModel } from "../models/technical.model";

@Injectable({
    providedIn: 'root'
})

export class TechnicalUseCase {
    constructor(
        private _repository: TechnicalRepository
    ){}

    getAll(taller:string): Observable<TechnicalModel[]>{
        return this._repository.getAll(taller)
    }

    addTechical(taller:string,technical:TechnicalModel): Promise<any>{
        return this._repository.addTechnical(taller,technical)
    }

    updateTechnical(taller:string,carnet:string,technical:TechnicalModel):Promise<any>{
        return this._repository.updateTechnical(taller,carnet,technical)
    }

    deleteTechnical(taller:string,carnet:string): Promise<any>{
        return this._repository.deleteTechnical(taller,carnet)
    }

    searchTechnicalByCi(taller:string,carnet:string): Observable<TechnicalModel|null>{
        return this._repository.searchTechnicalByCi(taller,carnet)
    }
}