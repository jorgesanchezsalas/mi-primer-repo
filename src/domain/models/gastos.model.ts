import { UserModel } from "./user.model"

export interface GastosModel{
    fecha: number
    detalle: string
    usuario: UserModel
    obserservacion: string
    monto: number
}

export interface GastosModelId extends GastosModel{
    id: string
}