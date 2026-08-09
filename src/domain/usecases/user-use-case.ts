import { Injectable } from "@angular/core";
import { UserRepository } from "../repositories/user.repository";
import { Observable } from "rxjs";
import { UserModel } from "../models/user.model";


@Injectable({
    providedIn: 'root'
})

export class UserUseCase {
    constructor(
        private _repository: UserRepository
    ){}

    readDocument(id:string): Observable<UserModel|null>{
        return this._repository.readDocument(id)
    }
    addUser(user:UserModel):Promise<any>{
        return this._repository.addUser(user)
    }
    addSolicitud(user:UserModel):Promise<any>{
        return this._repository.addSolicitud(user)
    }
    updateSolicitud(id: string,data:UserModel):Promise<any>{
        return this._repository.updateSolicitud(id,data)
    }
    getAllUsers(taller:string):Observable<UserModel[]>{
        return this._repository.getAllUsers(taller)
    }
    getAllSolicitudes(): Observable<UserModel[]>{
        return this._repository.getAllSolicitudes()
    }
    updateAutorizado(id:string):void{
        return this._repository.updateAutorizado(id)
    }
    updateUser(id:string, user:UserModel): Promise<any> {
        return this._repository.updateUser(id,user)
    }
    deleteUser(id:string): Promise<any>{
        return this._repository.deleteUser(id)
    }
}