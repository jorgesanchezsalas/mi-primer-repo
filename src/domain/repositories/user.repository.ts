import { Observable } from "rxjs";
import { UserModel } from "../models/user.model";


export abstract class UserRepository {
    abstract readDocument(id:string): Observable<UserModel|null>
    abstract addUser(user:UserModel):Promise<any>
    abstract addSolicitud(user:UserModel):Promise<any>
    abstract updateSolicitud(id: string,data:UserModel):Promise<any>
    abstract getAllUsers(taller:string):Observable<UserModel[]>
    abstract getAllSolicitudes(): Observable<UserModel[]>
    abstract updateAutorizado(id:string):void
    abstract updateUser(id:string, user:UserModel): Promise<any>
    abstract deleteUser(carnet:string): Promise<any>
}