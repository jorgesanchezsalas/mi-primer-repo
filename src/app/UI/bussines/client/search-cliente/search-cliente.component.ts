import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientModel } from '../../../../../domain/models/client.model';
import { ClientUseCase } from '../../../../../domain/usecases/client-use-case';
import { ClientProductService } from '../../../services/client-product.service';
import { filter, Subscription, take } from 'rxjs';
import { UserModel } from '../../../../../domain/models/user.model';
import { AuthService } from '../../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-search-cliente',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './search-cliente.component.html',
  styleUrl: './search-cliente.component.scss'
})
export class SearchClienteComponent implements OnInit, OnDestroy{
  private _clientUseCase = inject(ClientUseCase)
  private _cliente_product_service = inject(ClientProductService)
  private _authService = inject(AuthService)
  private _snackBar = inject(MatSnackBar)

  userTaller: string = ''
  subscriptionSearchCliente =Subscription.EMPTY
  clienteData:ClientModel|null = null
  searchForm!: FormGroup

  constructor(
    private _formBuilder : FormBuilder
  ){
    this.searchFormInit()
  }

  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter((usuario): usuario is UserModel => !!usuario),
      take(1)).subscribe(usuario=>{
        this.userTaller = usuario.taller
      })
  }

  ngOnDestroy(): void {
    this.subscriptionSearchCliente.unsubscribe()
  }
 
  searchFormInit(){
    this.searchForm = this._formBuilder.group({
      cliente:['',[Validators.required]]
    })
  }

  getCliente(){
    if(this.userTaller) {
      this.subscriptionSearchCliente = this._clientUseCase.searchClientByCi(this.userTaller,this.searchForm.value.cliente).pipe(take(1)).subscribe(res=>{
       if (this.subscriptionSearchCliente) {
      this.subscriptionSearchCliente.unsubscribe();
    }
        if (res) {
          this.clienteData = res;
          this._cliente_product_service.client.next(this.clienteData);
          this._snackBar.open('Cliente Encontrado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
        } else {
          this.clienteData = null; 
          this._cliente_product_service.client.next(null);
          this._snackBar.open('Cliente no encontrado', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
        }
       
       
    })
    }

    
  }

}
