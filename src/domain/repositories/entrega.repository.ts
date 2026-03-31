import { Observable } from "rxjs";
import { EntregaModel } from "../models/entrega.model";


export abstract class EntregaRepository {
          
    abstract getAll(): Observable<EntregaModel[]>
    abstract addEntrega(entrega:EntregaModel): void
}