import { Observable } from "rxjs";
import { ClientModel } from "../models/client.model";



export abstract class ClientRepository {
    abstract getAll(taller:string): Observable<ClientModel[]>
    abstract getAllClientsByMonth(taller:string,starMonth:number,endMonth:number): Observable<ClientModel[]>
    abstract addClient(taller:string,client:ClientModel): Promise<any>
    abstract updateClient(taller:string,carnet:string, client:ClientModel): Promise<any>
    abstract deleteClient(taller:string,carnet:string): Promise<any>
    abstract searchClientByCi(taller:string,carnet:string): Observable<ClientModel|null>
}   