import { Component, inject, OnInit } from '@angular/core';
import { QuotationService } from '../../../services/quotation.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ESTADOS, RecepcionModel} from '../../../../../domain/models/recepcion.model';
import { RecepcionUseCase } from '../../../../../domain/usecases/recepcion-use-case';
import { QuotationUseCase } from '../../../../../domain/usecases/quotation-use-case';
import { ReadDocumentService } from '../../../services/read-document.service';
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
  //private _readDocumentService = inject(ReadDocumentService)
  //userTaller: UserModel|null=null
  private _authService = inject(AuthService);
  userTaller: string = '';
  recepcionForm = this._cotizacionService.recepcionForm;
  datosCotizacion = this._cotizacionService.datosCotizacion;
  ngOnInit(): void {
    this.recepcionForm.reset();
    this._authService.usuario
      .pipe(
        filter((usuario) => usuario !== null),
        take(1),
      )
      .subscribe((usuario) => {
        this.userTaller = usuario.taller;
      });
    //this.getAuth()
  }
  /*
    getAuth(){
      this._readDocumentService.getUsuarioTaller().subscribe(res=>{
        this.userTaller = res
      })
    }*/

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
        observaciones: this.recepcionForm.value.observaciones,
      };
      if (this.userTaller)
        this._recpcionUseCase
          .addRecepcion(this.userTaller, recepcion)
          .then(() => {
            //alert('Recepcion exitosa');
            Swal.fire({
              title: '¡Ingreso Exitoso',
              text: `Se ha registrado el equipo con la orden Nro: 58`,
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
}
