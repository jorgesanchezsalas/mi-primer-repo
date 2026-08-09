import { Observable } from "rxjs";
import { AuthModel } from "../models/auth.model";
import { User } from "@angular/fire/auth";


export abstract class AuthRepository {
    abstract readDocument(id:string,taller:string): Observable<AuthModel>
    abstract getAuth(): Observable<User|null>
}