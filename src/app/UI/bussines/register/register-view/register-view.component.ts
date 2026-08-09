import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RegisterFormComponent } from '../register-form/register-form.component';

@Component({
  selector: 'app-register-view',
  standalone: true,
  imports: [],
  templateUrl: './register-view.component.html',
  styleUrl: './register-view.component.scss'
})
export class RegisterViewComponent {
  private _dialog = inject(MatDialog)

  addSolicitud(){
    this._dialog.open(RegisterFormComponent)
  }
}
