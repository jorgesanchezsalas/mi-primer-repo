import { Observable } from "rxjs";
import { RecepcionModel } from "../models/recepcion.model";
import { EntregaModel } from "../models/entrega.model";
import { EntregadosModel } from "../models/entregados.model";


export abstract class RecepcionRepository{
    abstract getAll(taller:string): Observable<RecepcionModel[]>
    abstract getAllPendientes(taller:string): Observable<RecepcionModel[]>
    abstract getAllNoReparados(taller:string): Observable<RecepcionModel[]>
    abstract getAllReparados(taller:string): Observable<RecepcionModel[]>
    abstract getAllReparacion(taller:string): Observable<RecepcionModel[]>
    abstract getAllEntregados(taller:string): Observable<EntregadosModel[]>
    abstract getAllByEntrega(taller:string): Observable<RecepcionModel[]>
    abstract getAllEntredadosByFecha(taller:string,fecha: number): Observable<EntregadosModel[]>
    abstract getAllEntregadosEntreFecha(taller:string,fechaInicio:number, fechafin:number): Observable<EntregadosModel[]>
    abstract addRecepcion(taller:string,recepcion: RecepcionModel): Promise<any>
    abstract addRecepcionEntregado(taller:string,entregados: EntregadosModel):void

}