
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

    getAll(): Observable<ClientModel[]>{
        return this._repository.getAll()
    }

    addClient(client:ClientModel): Promise<any>{
        return this._repository.addClient(client)
    }

    updateClient(carnet:string, client:ClientModel): Promise<any>{
        return this._repository.updateClient(carnet,client)
    }

    deleteClient(carnet:string): Promise<any>{
        return this._repository.deleteClient(carnet)
    }
} 