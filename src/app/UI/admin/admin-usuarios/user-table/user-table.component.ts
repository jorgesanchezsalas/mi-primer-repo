import { Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UserModel } from '../../../../../domain/models/user.model';
import { filter, Subscription, take } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../../../services/user.service';
import { UserUseCase } from '../../../../../domain/usecases/user-use-case';
import { UserFormComponent } from '../user-form/user-form.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginator,
    MatTableModule
  ],
  templateUrl: './user-table.component.html',
  styleUrl: './user-table.component.scss'
})
export class UserTableComponent implements OnInit, OnDestroy{
usuarios: UserModel[]=[]
  subscriptionGetAllUsers = Subscription.EMPTY
  private _authService = inject(AuthService)
  private _matDialog = inject(MatDialog)
  private _userService = inject(UserService)
  private _snackBar = inject(MatSnackBar)
  userTaller:UserModel|null = null
  dataSource = new MatTableDataSource()
  displayedColumns: string[] = ['email','nombre','taller','cargo','celular','acciones']
  
  constructor(private _userUserCase: UserUseCase){}

  @ViewChild(MatPaginator) paginator!: MatPaginator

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

  applyFilter(event: Event){
    const filterValue = (event.target as HTMLInputElement).value
    this.dataSource.filter = filterValue.trim().toLowerCase()
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }


  addUsuario(){
    this._userService.editable = false
    this._matDialog.open(UserFormComponent)
  }

  getAllNoAutorizados(){
    if(this.userTaller)
    this.subscriptionGetAllUsers = this._userUserCase.getAllUsers(this.userTaller.taller).subscribe(res=>{
      this.dataSource.data = res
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
