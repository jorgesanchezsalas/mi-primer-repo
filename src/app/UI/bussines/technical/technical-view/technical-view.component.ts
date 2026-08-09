import { Component, inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TechnicalService } from '../../../services/technical.service';
import { TechnicalFormComponent } from '../technical-form/technical-form.component';
import { TechnicalTableComponent } from '../technical-table/technical-table.component';
import { ReadDocumentService } from '../../../services/read-document.service';
import { UserModel } from '../../../../../domain/models/user.model';

@Component({
  selector: 'app-technical-view',
  standalone: true,
  imports: [
    TechnicalTableComponent
  ],
  templateUrl: './technical-view.component.html',
  styleUrl: './technical-view.component.scss'
})
export class TechnicalViewComponent{
  private _dialog = inject(MatDialog)
  private _technicalService = inject(TechnicalService)
  
  addTechnical(){
    this._technicalService.editable = false
    this._dialog.open(TechnicalFormComponent)
  }
}
