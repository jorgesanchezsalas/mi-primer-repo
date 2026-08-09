import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { TechnicalModel } from '../../../../../domain/models/technical.model';
import { TechnicalUseCase } from '../../../../../domain/usecases/technical-use-case';
import { MatDialog } from '@angular/material/dialog';
import { TechnicalService } from '../../../services/technical.service';
import { TechnicalFormComponent } from '../technical-form/technical-form.component';
import { Subscription } from 'rxjs';
import { ReadDocumentService } from '../../../services/read-document.service';
import { UserModel } from '../../../../../domain/models/user.model';

@Component({
  selector: 'app-technical-table',
  standalone: true,
  imports: [],
  templateUrl: './technical-table.component.html',
  styleUrl: './technical-table.component.scss'
})
export class TechnicalTableComponent implements OnInit, OnDestroy {
  tecnicos: TechnicalModel[]=[]
  private _technicalUseCase = inject(TechnicalUseCase)
  private _dialog = inject(MatDialog)
  private _technicalService = inject(TechnicalService)
  private _readDocumentService = inject(ReadDocumentService)
  userTaller: UserModel|null=null
  subscriptionGetAll = Subscription.EMPTY

  ngOnInit():void{
    //-this.getAll()
    this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetAll.unsubscribe()
  }

  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
      this.getAll()
    })
  }

  getAll(){
    if(this.userTaller)
    this.subscriptionGetAll = this._technicalUseCase.getAll(this.userTaller.taller).subscribe(res=>{
      this.tecnicos = res
    })
  }

  updateTechnical(technical: TechnicalModel){
    this._technicalService.editForm(technical)
    this._technicalService.editable = true
    this._dialog.open(TechnicalFormComponent)
  }

  deleteTechnical(technical:TechnicalModel){
    const confirmado = confirm(`Seguro que deseas eliminar al tecnico ${technical.nombre}`)
    if(confirmado) return
    if(this.userTaller)
    this._technicalUseCase.deleteTechnical(this.userTaller.taller,technical.carnet).then(()=>{
      alert('Tecnico Eliminado')
      this.getAll()
    })
  }
}
