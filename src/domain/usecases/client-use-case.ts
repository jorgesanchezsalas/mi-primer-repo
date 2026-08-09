
import { ClientRepository } from "../repositories/client.repository";
import { Observable } from "rxjs";
import { ClientModel } from "../models/client.model";
import { Inject, Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class ClientUseCase{
    constructor(
        private _repository: ClientRepository
    ){}

    getAll(taller:string): Observable<ClientModel[]>{
        return this._repository.getAll(taller)
    }

    getAllClientsByMonth(taller:string,starMonth:number,endMonth:number): Observable<ClientModel[]>{
        return this._repository.getAllClientsByMonth(taller,starMonth,endMonth)
    }

    addClient(taller:string,client:ClientModel): Promise<any>{
        return this._repository.addClient(taller,client)
    }

    updateClient(taller:string,carnet:string, client:ClientModel): Promise<any>{
        return this._repository.updateClient(taller,carnet,client)
    }

    deleteClient(taller:string,carnet:string): Promise<any>{
        return this._repository.deleteClient(taller,carnet)
    }

    searchClientByCi(taller:string,carnet:string): Observable<ClientModel|null>{
        return this._repository.searchClientByCi(taller,carnet)
    }
} 