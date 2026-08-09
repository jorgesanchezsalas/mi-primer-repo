import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { GastosService } from '../../../services/gastos.service';
import { GastosFormComponent } from '../gastos-form/gastos-form.component';
import { GastosTableComponent } from "../gastos-table/gastos-table.component";

@Component({
  selector: 'app-gastos-view',
  standalone: true,
  imports: [GastosTableComponent],
  templateUrl: './gastos-view.component.html',
  styleUrl: './gastos-view.component.scss'
})
export class GastosViewComponent {
  private _dialog = inject(MatDialog)
  private _gastoService = inject(GastosService)

  addGastos(){
    this._gastoService.editable = false
    this._dialog.open(GastosFormComponent)
  }
}
