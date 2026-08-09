import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit } from '@angular/core';
import { ESTADOS,RecepcionModel } from '../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../domain/usecases/recepcion-use-case';
import { ReadDocumentService } from '../../UI/services/read-document.service';
import { UserModel } from '../../../domain/models/user.model';

@Component({
  selector: 'app-tabla-recepciones',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './tabla-recepciones.component.html',
  styleUrl: './tabla-recepciones.component.scss'
})
export class TablaRecepcionesComponent implements OnInit{
  dataSource = input.required<RecepcionModel[]>()
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _readDocumentService = inject(ReadDocumentService)
  userTaller: UserModel|null=null

  ngOnInit(): void {
    this.getAuth()
  }
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
    })
  }

  reparar(recepcion: RecepcionModel){
    recepcion.estado = ESTADOS.REPARADO
    if(this.userTaller)
    this._recepcionUseCase.addRecepcion(this.userTaller?.taller,recepcion)

  }

  noReparado(recepcion:RecepcionModel){
    recepcion.estado = ESTADOS.NO_REPARADO
    if(this.userTaller)
    this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
  }

  reparado(recepcion: RecepcionModel){
    recepcion.estado = ESTADOS.ENTREGADO
    if(this.userTaller)
    this._recepcionUseCase.addRecepcion(this.userTaller.taller,recepcion)
  }
}
