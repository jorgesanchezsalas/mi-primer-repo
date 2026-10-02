import { Component, inject } from '@angular/core';
import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ClientModel } from '../../../../domain/models/client.model';
import { ClientService } from '../../../UI/services/client';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { AuthService } from '../../../UI/services/auth.service';
import { filter, take } from 'rxjs';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
  ],
  templateUrl: './client-form.html',
  styleUrl: './client-form.scss',
})
export class ClientForm {
  private _clientUseCase = inject(ClientUseCase);
  private _clienteService = inject(ClientService);
  private _authService = inject(AuthService);
  private _dialogRef = inject(MatDialogRef<ClientForm>);
  private _snackBar = inject(MatSnackBar)

  userTaller: string = '';
  isEdit = this._clienteService.editable;
  clientForm = this._clienteService.clientForm;

  constructor() {
    if (!this.isEdit) {
      this.clientForm.reset();
    }
    this._authService.usuario
      .pipe(
        filter((usuario) => usuario !== null),
        take(1),
      )
      .subscribe((usuario) => {
        if (usuario) {
          this.userTaller = usuario.taller;
        }
      });
  }

  addClient() {
    if (this.userTaller) {
      const client: ClientModel = {
        carnet: this.clientForm.value.carnet,
        nombre: this.capitalizarTexto(this.clientForm.value.nombre),
        apellidos: this.capitalizarTexto(this.clientForm.value.apellidos),
        celular: this.clientForm.value.celular,
        fechaRegistro: Date.now(),
      };
      if(this.isEdit){
        this._clientUseCase.addClient(this.userTaller, client).then(() => {
        this._snackBar.open('Cliente actualizado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top', 
        });

        this.closeForm(true);
      });
      } else {
        this._clientUseCase.addClient(this.userTaller, client).then(() => {
        this._snackBar.open('Cliente adicionado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });

        this.closeForm(true);
      });
      }
      
    }
  }

  //La primera letra de cada palabra lo convierte a mayuscula
  capitalizarTexto(texto: string): string {
    if (!texto) return '';
    return texto
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1))
      .join(' ');
  }

  closeForm(result: boolean = false): void {
    this._dialogRef.close(result);
  }
}
