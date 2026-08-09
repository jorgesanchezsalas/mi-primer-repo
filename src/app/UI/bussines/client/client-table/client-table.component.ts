import { Component, inject, Input, OnDestroy, OnInit, signal, Signal, ViewChild } from '@angular/core';
import { ClientModel } from '../../../../../domain/models/client.model';
import { ClientUseCase } from '../../../../../domain/usecases/client-use-case';
import { MatDialog } from '@angular/material/dialog';
import { ClientService } from '../../../services/client';
import { ClientForm } from '../../../../componentes/formularios/client-form/client-form';
import { debounceTime, filter, Subject, Subscription, take, takeUntil } from 'rxjs';
import { ReadDocumentService } from '../../../services/read-document.service';
import { UserModel } from '../../../../../domain/models/user.model';
import { AuthService } from '../../../services/auth.service';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { DatosService } from '../../../services/datos.service';
import { MatPaginator } from "@angular/material/paginator";

@Component({
  selector: 'app-client-table',
  standalone: true,
  imports: [FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule, MatPaginator],
  templateUrl: './client-table.component.html',
  styleUrl: './client-table.component.scss'
})
export class ClientTableComponent implements OnInit, OnDestroy{
   
    cliente: ClientModel|null = null
    private _clientUseCase = inject(ClientUseCase)
    private _dialog = inject(MatDialog)
    private _clientService = inject(ClientService)
    private _authService = inject(AuthService)
    private _datosService = inject(DatosService)
    //userTaller: UserModel|null= null
    userTaller: string = ''
    subscriptionGetAll = Subscription.EMPTY
    idCarnet = signal<string>('')
    todos = signal<string>('')
    
    displayedColumns: string[] = ['Nro','nombre', 'apellidos', 'celular','acciones'];
    dataSource = new MatTableDataSource();
    onDestroy$: Subject<boolean>= new Subject()

    @ViewChild(MatPaginator) paginator!: MatPaginator;
    ngOnInit(): void {
      this.getAll()
    }

    ngOnDestroy(): void {
      this.onDestroy$.next(true)
    }

  

  getAll(){
    this._datosService.clientes$.pipe(
      takeUntil(this.onDestroy$)
    ).subscribe(res=>{
      this.dataSource.data = res
    })
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

/*
    getAllSelect(){
      this.subscriptionGetAll = this._clientUseCase.getAll(this.userTaller).subscribe(res=>{
        this.clientes= res
      })
    }
    
    getAll(){
      //if(this.userTaller)
      this.subscriptionGetAll = this._clientUseCase.getAll(this.userTaller).subscribe(res=>{
        this.clientes= res
        this.dataSource.data = res
      })
      
    }
    

    getAllBySelect(){
      if(this.userTaller){
        if(this.todos() === 'Todos'){
        this.getAll()
        setTimeout(()=>{
          this.todos.set('')
        },50)
      }
      }
    }

    getCliente(ci:string){
      this.subscriptionGetAll = this._clientUseCase.searchClientByCi(this.userTaller,ci).subscribe(res=>{
        if(res){
          console.log(res)
          this.cliente = res
          this.clientes.length = 0
          this.clientes.push(this.cliente)
          this.idCarnet.set('')
        } else {
          this.idCarnet.set('')
        }
      })
    }

    getTotalClientes(){
      return this.clientes.length
    }
  */
    updateClient(client: ClientModel){
      this._clientService.editForm(client)
      this._clientService.editable = true
      this._dialog.open(ClientForm)
    }
  
    deleteClient(client:ClientModel){
      const confirmado = confirm(`Seguro que deseas eliminar al cliente ${client.nombre}?`)
      if(!confirmado) return
      if(this.userTaller)
      this._clientUseCase.deleteClient(this.userTaller,client.carnet).then(()=>{
        alert('cliente eliminado')
        //this.getAll()  
      })
      
    }
}
