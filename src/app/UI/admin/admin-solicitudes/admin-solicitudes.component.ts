import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { UserModel } from '../../../../domain/models/user.model';
import { UserUseCase } from '../../../../domain/usecases/user-use-case';
import { Subscription } from 'rxjs';
import { CARGOS } from '../../core/constantes/constante-cargo';
import { ReadDocumentService } from '../../services/read-document.service';

@Component({
  selector: 'app-admin-solicitudes',
  standalone: true,
  imports: [],
  templateUrl: './admin-solicitudes.component.html',
  styleUrl: './admin-solicitudes.component.scss'
})
export class AdminSolicitudesComponent implements OnInit, OnDestroy {
  solicitudes: UserModel[]=[]
  subscriptionGetAllSolicitudes = Subscription.EMPTY
  
  constructor(private _userUserCase: UserUseCase){}

  ngOnInit(): void {
      this.getAllSolicitudes()
      
    }

  ngOnDestroy(): void {
    this.subscriptionGetAllSolicitudes.unsubscribe()
  }

   
  
    getAllSolicitudes(){
     
      this.subscriptionGetAllSolicitudes = this._userUserCase.getAllSolicitudes().subscribe(res=>{
        this.solicitudes = res
      })
    }

    addUsuario(user:UserModel){
      
      this._userUserCase.updateSolicitud(user.id,user).then(()=>{
        alert('Actualizado')
      }).catch(e=>{
        alert(e)
      })
      
      this._userUserCase.addUser(user).then(()=>{
        alert('Aceptado')
      }).catch(e=>{
        alert(e)
      })
    }
  
    autorizar(id:string){
      
      this._userUserCase.updateAutorizado(id)
    }
}
