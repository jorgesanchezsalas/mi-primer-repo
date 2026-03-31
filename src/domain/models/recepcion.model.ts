import { ClientModel } from "./client.model"
import { ProductModel } from "./product.model"

export enum ESTADOS{
    PENDIENTE = 'pendiente',
    NO_REPARADO = 'no reparado',
    REPARADO = 'reparado',
    ENTREGADO = 'entregado'
}

export interface RecepcionModel {
    fecha: number
    cliente: ClientModel|null
    celular: ProductModel|null
    imei: string
    falla: string
    tecnicoAsignado: string
    observaciones: string,
    estado: string
}