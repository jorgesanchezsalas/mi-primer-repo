import { Component, inject, input } from '@angular/core';
import { ESTADOS, RecepcionModel } from '../../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recepcion-vista-table',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './recepcion-vista-table.component.html',
  styleUrl: './recepcion-vista-table.component.scss'
})
export class RecepcionVistaTableComponent {
  dataSource = input.required<RecepcionModel[]>()
    private _recepcionUseCase = inject(RecepcionUseCase)
  
    reparar(recepcion: RecepcionModel){
      recepcion.estado = ESTADOS.REPARADO
      this._recepcionUseCase.addRecepcion(recepcion)
  
    }
  
    noReparado(recepcion:RecepcionModel){
      recepcion.estado = ESTADOS.NO_REPARADO
      this._recepcionUseCase.addRecepcion(recepcion)
    }
  
    reparado(recepcion: RecepcionModel){
      recepcion.estado = ESTADOS.ENTREGADO
      this._recepcionUseCase.addRecepcion(recepcion)
    }
}
