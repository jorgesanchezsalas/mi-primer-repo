import { Injectable } from "@angular/core";
import { QuotationRepository } from "../repositories/quotation.repository";
import { Observable } from "rxjs";
import { QuotationModel } from "../models/quotation.model";

@Injectable({
    providedIn: 'root'
})

export class QuotationUseCase{
    constructor(
        private _repository: QuotationRepository
    ){}

    getAll(taller:string): Observable<QuotationModel[]>{
        return this._repository.getAll(taller)
    }
    getAllRecepcionar(taller:string):Observable<QuotationModel[]>{
        return this._repository.getAllRecepcionar(taller)
    }
    addQuotation(taller:string, quotation: QuotationModel): Promise<any>{
        return this._repository.addQuotation(taller, quotation)
    }
    deleteQuotation(taller:string,id:string):Promise<any>{ 
        return this._repository.deleteQuotation(taller,id)
    }
    getAllByFecha(taller:string,fechaStar:number,fechaEnd:number): Observable <QuotationModel[]>{
        return this._repository.getAllByFecha(taller,fechaStar,fechaEnd)
    }
    getAllByEstado(taller:string,fechaStar:number,fechaEnd:number,estado:boolean): Observable<QuotationModel[]>{
        return this._repository.getAllByEstado(taller,fechaStar,fechaEnd,estado)
    }
}