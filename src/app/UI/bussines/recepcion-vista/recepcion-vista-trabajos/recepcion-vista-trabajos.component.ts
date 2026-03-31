import { Component } from '@angular/core';

@Component({
  selector: 'app-recepcion-vista-trabajos',
  standalone: true,
  imports: [],
  templateUrl: './recepcion-vista-trabajos.component.html',
  styleUrl: './recepcion-vista-trabajos.component.scss'
})
export class RecepcionVistaTrabajosComponent {
   private _recepcionUseCase = inject(RecepcionUseCase)
    private _datosRecepcionServices = inject(DatosRecepcionService)
    pendientes = 0
    reparados = 0
    noReparados = 0
  
    ngOnInit(): void{
      /*this.getAllPendiente()
      this.getAllNoReparado()
      this.getAllReparado()*/
      this.getAllEstados()
    }
  
    getAllEstados(){
      this._datosRecepcionServices.getPendientes().subscribe(res=>{
        this.pendientes = res.length
      })
      this._datosRecepcionServices.getNoReparados().subscribe(res=>{
        this.noReparados = res.length
      })
      this._datosRecepcionServices.getReparados().subscribe(res=>{
        this.reparados = res.length
      })
    }
  
    getAllPendiente(){
      console.log('Pendientes')
      this._datosRecepcionServices.estado.next(ESTADOS.PENDIENTE)
      
    }
  
    getAllNoReparado(){
      console.log('No reparados')
      this._datosRecepcionServices.estado.next(ESTADOS.NO_REPARADO)
      
      
    }
    
    getAllReparado(){
      console.log('Reparados')
      this._datosRecepcionServices.estado.next(ESTADOS.REPARADO)
      
    }
}
