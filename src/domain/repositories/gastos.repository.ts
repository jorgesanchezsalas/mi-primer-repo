import { Observable } from "rxjs";
import { GastosModel, GastosModelId } from "../models/gastos.model";

export abstract class GatosRepository{
    abstract addGastos(taller: string,data:GastosModel):Promise<void>
    abstract getAll(taller: string):Observable<GastosModelId[]>
}