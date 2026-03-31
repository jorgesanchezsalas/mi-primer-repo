import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CalculadoraService {
  precio: number = 0
    descuento: number = 0

    descontar(total: number, descuento: number):number{
        return total*descuento
    }
}
