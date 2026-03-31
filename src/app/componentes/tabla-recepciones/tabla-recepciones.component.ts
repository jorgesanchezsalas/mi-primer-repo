import { CommonModule } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { ESTADOS,RecepcionModel } from '../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../domain/usecases/recepcion-use-case';

@Component({
  selector: 'app-tabla-recepciones',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './tabla-recepciones.component.html',
  styleUrl: './tabla-recepciones.component.scss'
})
export class TablaRecepcionesComponent {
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
