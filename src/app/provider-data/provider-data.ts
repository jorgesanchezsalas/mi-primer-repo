import { Provider } from "@angular/core";
import { ClientRepository } from "../../domain/repositories/client.repository";
import { ClientImplement } from "./implements/client.implements";
import { ProductRepository } from "../../domain/repositories/product.repository";
import { ProductImplement } from "./implements/product.implements";
import { RecepcionRepository } from "../../domain/repositories/recepcion.repository";
import { RecepcionImplement } from "./implements/recepcion.implement";
import { AuthRepository } from "../../domain/repositories/auth.repository";
import { AuthImplementation } from "./implements/auth.implements";


export const providerData: Provider[]=[
    {
        provide: ClientRepository, useClass: ClientImplement
    },
    {
        provide: ProductRepository, useClass: ProductImplement
    },
    {
        provide: RecepcionRepository, useClass: RecepcionImplement
    },
    {
        provide: AuthRepository, useClass: AuthImplementation
    }

]