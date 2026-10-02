import { ClientModel } from "./client.model"
import { ProductModel } from "./product.model"

export enum ESTADOS{
    PENDIENTE = 'pendiente',
    NO_REPARADO = 'no reparado',
    NO_REPARADO_EMPLEADO = 'no reparado empleado',
    REPARADO = 'reparado',
    ENTREGADO = 'entregado',
    REPARACION = 'reparacion'
}

export interface RecepcionModel {
    fecha: number
    cliente: ClientModel|null
    celular: ProductModel|null
    imei: string
    falla: string
    observaciones: string
    tecnicoAsignado: string
    estado: string
    estadoRepuesto: string
    repuesto: string
    costoRepuesto: number
    manoObra: number
    precio: number
    observacionTecnica:string
}