import { Component, inject, OnInit } from '@angular/core';
import { QuotationService } from '../../../services/quotation.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ESTADOS, RecepcionModel} from '../../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { QuotationUseCase } from '../../../../../domain/usecases/quotation-use-case';
import { UserModel } from '../../../../../domain/models/user.model';
import { AuthService } from '../../../services/auth.service';
import { filter, take } from 'rxjs';
import Swal from 'sweetalert2'


@Component({
  selector: 'app-recepcion-form',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, MatDialogModule, CommonModule],
  templateUrl: './recepcion-form.component.html',
  styleUrl: './recepcion-form.component.scss',
})
export class RecepcionFormComponent implements OnInit {

  private _cotizacionService = inject(QuotationService);
  private _cotizacionUseCase = inject(QuotationUseCase);
  private _recpcionUseCase = inject(RecepcionUseCase);
  private _authService = inject(AuthService);
  private _dialogRef = inject(MatDialogRef<RecepcionFormComponent>);

  userTaller: string = '';
  recepcionForm = this._cotizacionService.recepcionForm;
  datosCotizacion = this._cotizacionService.datosCotizacion;
  

  ngOnInit(): void {
    this.recepcionForm.reset();
    this._authService.usuario
      .pipe(
        filter((usuario): usuario is UserModel => !!usuario),
        take(1),
      )
      .subscribe((usuario) => {
        this.userTaller = usuario.taller;
      });
    
  }

  addRecepcion() {
    if (this.datosCotizacion) {
      const recepcion: RecepcionModel = {
        fecha: Date.now(),
        cliente: this.datosCotizacion.client,
        celular: this.datosCotizacion.product,
        falla: this.datosCotizacion.falla,
        estado: ESTADOS.PENDIENTE,
        imei: this.recepcionForm.value.imei,
        repuesto: this.datosCotizacion.repuesto,
        costoRepuesto: this.datosCotizacion.costoRepuesto,
        manoObra: this.datosCotizacion.manoObra,
        precio: this.datosCotizacion.precio,
        estadoRepuesto: '',
        tecnicoAsignado: '',
        observaciones: this.capitalizarTexto(this.recepcionForm.value.observaciones),
        observacionTecnica: '',
      };
      if (this.userTaller)
        this._recpcionUseCase
          .addRecepcion(this.userTaller, recepcion)
          .then(() => {
            
            Swal.fire({
              title: '¡Ingreso Exitoso',
              text: `Se ha registrado el servicio a nombre de: ${recepcion.cliente?.nombre} ${recepcion.cliente?.apellidos} `,
              icon: 'success',
              confirmButtonText: 'Entendido',
              confirmButtonColor: '#0061f2'
            })
          })
          .catch((e) => {
            alert(e);
          });
      this.datosCotizacion.recepcionar = true;
      if (this.userTaller)
        this._cotizacionUseCase
          .addQuotation(this.userTaller, this.datosCotizacion)
          .then(() => {
            //alert('cotizacion actualizada')
          });
    }

    this.recepcionForm.reset();
  }

  closeForm(result: boolean = false): void {
    this.resetData()
    this._dialogRef.close(result);
  }

  resetData(): void {
    
    if (this.recepcionForm) {
      this.recepcionForm.reset();
    }
  }

  capitalizarTexto(texto: string): string {

  if (!texto) return '';

  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();

}
}
