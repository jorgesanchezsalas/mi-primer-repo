import { Provider } from "@angular/core";
import { ClientRepository } from "../../domain/repositories/client.repository";
import { ClientImplement } from "./implements/client.implements";
import { ProductRepository } from "../../domain/repositories/product.repository";
import { ProductImplement } from "./implements/product.implements";
import { RecepcionRepository } from "../../domain/repositories/recepcion.repository";
import { RecepcionImplement } from "./implements/recepcion.implement";
import { AuthRepository } from "../../domain/repositories/auth.repository";
import { AuthImplementation } from "./implements/auth.implements";
import { QuotationRepository } from "../../domain/repositories/quotation.repository";
import { QuotationImplement } from "./implements/quotation.implements";
import { TechnicalRepository } from "../../domain/repositories/technical.repository";
import { TechnicalImplement } from "./implements/technical.implements";
import { UserRepository } from "../../domain/repositories/user.repository";
import { UserImplement } from "./implements/user.implements";
import { GastosImplementation } from "./implements/gastos.implements";
import { GatosRepository } from "../../domain/repositories/gastos.repository";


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
    },
    {
        provide: QuotationRepository, useClass: QuotationImplement
    },
    {
        provide: TechnicalRepository, useClass: TechnicalImplement
    },
    {
        provide: UserRepository, useClass: UserImplement
    },
    {
        provide: GatosRepository, useClass: GastosImplementation
    }

]