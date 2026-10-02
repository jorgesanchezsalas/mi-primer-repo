import { Component, inject, OnInit } from '@angular/core';
import { MatDialogContent, MatDialogRef } from '@angular/material/dialog';
import { QuotationService } from '../../../services/quotation.service';
import { QuotationUseCase } from '../../../../../domain/usecases/quotation-use-case';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { AuthService } from '../../../services/auth.service';
import { filter, take } from 'rxjs';
import { UserModel } from '../../../../../domain/models/user.model';
import { RecepcionModel } from '../../../../../domain/models/recepcion.model';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-reparacion-form',
  standalone: true,
  imports: [MatDialogContent,
    ReactiveFormsModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './reparacion-form.component.html',
  styleUrl: './reparacion-form.component.scss'
})
export class ReparacionFormComponent implements OnInit{
  private _cotizacionService = inject(QuotationService)
  private _cotizacionUseCase = inject(QuotationUseCase)
  private _recepcionUseCase = inject(RecepcionUseCase)
  private _authService = inject(AuthService)
  private _dialogRef = inject(MatDialogRef<ReparacionFormComponent>)
  private _snackBar = inject(MatSnackBar)
  userTaller: string = ''
  reparacionForm = this._cotizacionService.reparacionForm
  datosRecepcion = this._cotizacionService.datosRecepcion

  ngOnInit(): void {
    this.reparacionForm.reset()
    this._authService.usuario.pipe(
      filter((usuario): usuario is UserModel => !!usuario),
      take(1),
    ).subscribe((usuario) => {
      this.userTaller = usuario.taller
    })
  }

  addReparacion(){
    if (this.datosRecepcion) {
          const recepcion: RecepcionModel = {
            fecha: this.datosRecepcion.fecha,
            cliente: this.datosRecepcion.cliente,
            celular: this.datosRecepcion.celular,
            falla: this.datosRecepcion.falla,
            estado: this.datosRecepcion.estado,
            imei: this.datosRecepcion.imei,
            repuesto: this.datosRecepcion.repuesto,
            costoRepuesto: this.datosRecepcion.costoRepuesto,
            manoObra: this.datosRecepcion.manoObra,
            precio: this.datosRecepcion.precio,
            estadoRepuesto: this.datosRecepcion.estadoRepuesto,
            tecnicoAsignado: this.datosRecepcion.tecnicoAsignado,
            observaciones: this.datosRecepcion.observaciones,
            observacionTecnica:this.capitalizarTexto(this.reparacionForm.value.reparacion)
          };
          if (this.userTaller)
            this._recepcionUseCase
              .addRecepcion(this.userTaller, recepcion)
              .then(() => {
                this._snackBar.open('Observcación Técnica con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
                this._dialogRef.close(true)
              })
              .catch((e) => {
                alert(e);
              });
        }
    
        this.reparacionForm.reset();
  }

  closeForm(result: boolean = false): void {
    this.resetData()
    this._dialogRef.close(result);
  }

  resetData(): void {
    
    if (this.reparacionForm) {
      this.reparacionForm.reset();
    }
  }

  capitalizarTexto(texto: string): string {

  if (!texto) return '';

  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();

}

}
