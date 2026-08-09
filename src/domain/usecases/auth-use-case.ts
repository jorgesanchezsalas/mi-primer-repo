import { Injectable } from "@angular/core";
import { AuthRepository } from "../repositories/auth.repository";
import { Observable } from "rxjs";
import { AuthModel } from "../models/auth.model";
import { User } from "@angular/fire/auth";

@Injectable({
    providedIn: 'root'
})

export class AuthUseCase{
    constructor(
        private _repository : AuthRepository
    ){}

    readDocument(id: string,taller:string): Observable<AuthModel>{
        return this._repository.readDocument(id,taller)
    }

    getAuth(): Observable<User|null>{
        return this._repository.getAuth()
    }
}