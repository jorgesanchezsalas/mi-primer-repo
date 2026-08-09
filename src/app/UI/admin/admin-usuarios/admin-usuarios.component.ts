import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { UserModel } from '../../../../domain/models/user.model';
import { UserUseCase } from '../../../../domain/usecases/user-use-case';
import { filter, Subscription, take } from 'rxjs';
import { ReadDocumentService } from '../../services/read-document.service';
import { AuthService } from '../../services/auth.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { UserService } from '../../services/user.service';
import { UserFormComponent } from './user-form/user-form.component';

@Component({
  selector: 'app-admin-usuarios',
  standalone: true,
  imports: [],
  templateUrl: './admin-usuarios.component.html',
  styleUrl: './admin-usuarios.component.scss'
})
export class AdminUsuariosComponent implements OnInit, OnDestroy {
  usuarios: UserModel[]=[]
  subscriptionGetAllUsers = Subscription.EMPTY
  private _authService = inject(AuthService)
  private _matDialog = inject(MatDialog)
  private _userService = inject(UserService)
  userTaller:UserModel|null = null
  
  constructor(private _userUserCase: UserUseCase){}

  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter(usuario => usuario !== null),
      take(1)).subscribe(usuario => {
        this.userTaller = usuario
      })
    this.getAllNoAutorizados()
  }

  ngOnDestroy(): void {
    this.subscriptionGetAllUsers.unsubscribe()
  }

  addUsuario(){
    this._userService.editable = false
    this._matDialog.open(UserFormComponent)
  }

  getAllNoAutorizados(){
    if(this.userTaller)
    this.subscriptionGetAllUsers = this._userUserCase.getAllUsers(this.userTaller.taller).subscribe(res=>{
      this.usuarios = res
    })
  }

  updateUser(user:UserModel){
    this._userService.editForm(user)
    this._userService.editable = true
    this._matDialog.open(UserFormComponent)
  }

  deleteUser(user:UserModel){
    const confirmado = confirm(`Seguro que deseas eliminar al usuario ${user.nombre}?`)
    if(!confirmado) return
    if(this.userTaller)
      this._userUserCase.deleteUser(user.id).then(()=>{
        alert('Usuario eliminado')
        //this.getAll()  
    })
  }

  autorizar(id:string){
    
    this._userUserCase.updateAutorizado(id)
  }
}
