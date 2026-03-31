import { Observable } from "rxjs";
import { RecepcionModel } from "../models/recepcion.model";


export abstract class RecepcionRepository{
    abstract getAll(): Observable<RecepcionModel[]>
    abstract getAllPendientes(): Observable<RecepcionModel[]>
    abstract getAllNoReparados(): Observable<RecepcionModel[]>
    abstract getAllReparados(): Observable<RecepcionModel[]>
    abstract addRecepcion(recepcion: RecepcionModel): void
}