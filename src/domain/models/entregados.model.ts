import { ClientModel } from "./client.model"
import { ProductModel } from "./product.model"

export interface EntregadosModel {
    fecha: number
    fechaEntregado: number
    cliente: ClientModel|null
    celular: ProductModel|null
    imei: string
    falla: string 
    tecnicoAsignado: string
    observaciones: string
    estado: string
    estadoRepuesto: string
    estadoEntrega: string
    entrego: string
    repuesto: string
    costoRepuesto: number
    manoObra: number
    salidaRepuesto: number
    precio: number
    observacionTecnica: string
}