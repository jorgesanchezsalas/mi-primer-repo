import { Component, inject } from '@angular/core';
import { RecepcionUseCase } from '../../../../domain/usecases/recepcion-use-case';

import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';


@Component({
  selector: 'app-recepcion-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './recepcion-form.html',
  styleUrl: './recepcion-form.scss',
})
export class RecepcionForm {

  private _recepcionUseCase = inject(RecepcionUseCase)
 

}
