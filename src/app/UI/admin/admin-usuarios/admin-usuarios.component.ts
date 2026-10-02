import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { UserModel } from '../../../../domain/models/user.model';
import { UserUseCase } from '../../../../domain/usecases/user-use-case';
import { filter, Subscription, take } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../../services/user.service';
import { UserFormComponent } from './user-form/user-form.component';
import { UserTableComponent } from './user-table/user-table.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-admin-usuarios',
  standalone: true,
  imports: [UserTableComponent],
  templateUrl: './admin-usuarios.component.html',
  styleUrl: './admin-usuarios.component.scss'
})
export class AdminUsuariosComponent implements OnInit, OnDestroy {
  usuarios: UserModel[]=[]
  subscriptionGetAllUsers = Subscription.EMPTY
  private _authService = inject(AuthService)
  private _matDialog = inject(MatDialog)
  private _userService = inject(UserService)
  private _snackBar = inject(MatSnackBar)
  userTaller:UserModel|null = null
  
  constructor(private _userUserCase: UserUseCase){}

  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter((usuario): usuario is UserModel => !!usuario),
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
    this._matDialog.open(UserFormComponent,{
      width: '420px',
      maxWidth: '90vw',
      height: 'auto',
      maxHeight: '96vh', // <--- Evita que el modal se salga del viewport
      panelClass: 'custom-responsive-dialog', // Clase global personalizada si la estás usando
      disableClose: false
    })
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
        this._snackBar.open('Usuario eliminado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        }); 
    })
  }

  autorizar(id:string){
    
    this._userUserCase.updateAutorizado(id)
  }
}
