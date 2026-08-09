import { Observable } from "rxjs";
import { TechnicalModel } from "../models/technical.model";


export abstract class TechnicalRepository {
    abstract getAll(taller:string): Observable<TechnicalModel[]>
    abstract addTechnical(taller:string,technical:TechnicalModel): Promise<any>
    abstract updateTechnical(taller:string,carnet:string, technical:TechnicalModel):Promise<any>
    abstract deleteTechnical(taller:string,carnet:string):Promise<any>
    abstract searchTechnicalByCi(taller:string,carnet:string): Observable<TechnicalModel|null>
}