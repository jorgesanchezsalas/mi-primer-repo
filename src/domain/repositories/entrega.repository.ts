import { Observable } from "rxjs";


export abstract class EntregaRepository {
          
    abstract getAll(): Observable<EntregaModel[]>
    abstract addEntrega(entrega:EntregaModel): void
}