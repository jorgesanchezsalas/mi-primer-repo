import { Component, inject, OnInit } from '@angular/core';
import { TechnicalUseCase } from '../../../../../domain/usecases/technical-use-case';
import { TechnicalService } from '../../../services/technical.service';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { ReadDocumentService } from '../../../services/read-document.service';
import { UserModel } from '../../../../../domain/models/user.model';

@Component({
  selector: 'app-technical-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './technical-form.component.html',
  styleUrl: './technical-form.component.scss'
})
export class TechnicalFormComponent implements OnInit{
  private _technicalUseCase = inject(TechnicalUseCase)
  private _technicalService = inject(TechnicalService)
  private _readDocumentService = inject(ReadDocumentService)
  userTaller: UserModel|null=null
  isEdit = this._technicalService.editable
  technicalForm = this._technicalService.technicalForm

  ngOnInit(): void {
    this.getAuth()
  }
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
    })
  }
  addTechnical(){
    if(this.userTaller)
    this._technicalUseCase.addTechical(this.userTaller.taller,this.technicalForm.value)
  }
}
