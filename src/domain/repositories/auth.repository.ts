import { Observable } from "rxjs";
import { AuthModel } from "../models/auth.model";


export abstract class AuthRepository {
    abstract readDocument(id:string): Observable<AuthModel>
}