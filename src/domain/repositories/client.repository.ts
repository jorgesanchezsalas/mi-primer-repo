import { Observable } from "rxjs";
import { ClientModel } from "../models/client.model";



export abstract class ClientRepository {
    abstract getAll(): Observable<ClientModel[]>
    abstract addClient(client:ClientModel): Promise<any>
    abstract updateClient(carnet:string, client:ClientModel): Promise<any>
    abstract deleteClient(carnet:string): Promise<any>
}   