import { Observable } from "rxjs";
import { QuotationModel } from "../models/quotation.model";

export abstract class QuotationRepository{
 abstract getAll(taller:string): Observable<QuotationModel[]>
 abstract getAllRecepcionar(taller:string): Observable<QuotationModel[]>
 abstract addQuotation(taller:string,quotation: QuotationModel): Promise<any>
 abstract deleteQuotation(taller:string,id:string): Promise <any>
 abstract getAllByFecha(taller:string,fechaStar:number,fechaEnd:number): Observable <QuotationModel[]>
 abstract getAllByEstado(taller:string,fechaStar:number,fechaEnd:number,estado:boolean): Observable<QuotationModel[]>
}