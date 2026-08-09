import { ClientModel } from "./client.model";
import { ProductModel } from "./product.model";

export interface QuotationModel{
    fecha: number
    client: ClientModel|null
    product: ProductModel|null
    falla: string
    repuesto: string
    costoRepuesto: number
    manoObra: number
    precio: number
    recepcionar: boolean   
}