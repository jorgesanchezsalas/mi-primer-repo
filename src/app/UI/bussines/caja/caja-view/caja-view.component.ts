import { Component, signal } from '@angular/core';
import { CajaTableComponent } from "../caja-table/caja-table.component";

@Component({
  selector: 'app-caja-view',
  standalone: true,
  imports: [CajaTableComponent],
  templateUrl: './caja-view.component.html',
  styleUrl: './caja-view.component.scss'
})
export class CajaViewComponent {
  conteoEquipos = signal<{reparados:number; noReparados:number; ganaciaDia:number}>({ 
    reparados: 0, 
    noReparados: 0,
    ganaciaDia: 0
  })

  actualizarMetricasCaja(metricas: { reparados: number; noReparados: number; ganaciaDia: number }) {
    this.conteoEquipos.set(metricas);
  }
}
