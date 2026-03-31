import { Injectable } from "@angular/core";
import { AuthRepository } from "../repositories/auth.repository";
import { Observable } from "rxjs";
import { AuthModel } from "../models/auth.model";

@Injectable({
    providedIn: 'root'
})

export class AuthUseCase{
    constructor(
        private _repository : AuthRepository
    ){}

    readDocument(id: string): Observable<AuthModel>{
        return this._repository.readDocument(id)
    }
}