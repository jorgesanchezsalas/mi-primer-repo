import { Component, inject, model, OnDestroy, OnInit, signal } from '@angular/core';
import { ProductModel } from '../../../../domain/models/product.model';
import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { MatDialog } from '@angular/material/dialog';
import { ProductForm } from '../../formularios/product-form/product-form';
import { filter, Subject, Subscription, take, takeUntil } from 'rxjs';
import { ReadDocumentService } from '../../../UI/services/read-document.service';
import { UserModel } from '../../../../domain/models/user.model';
import { AuthService } from '../../../UI/services/auth.service';
import { ProductService } from '../../../UI/services/product';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DatosService } from '../../../UI/services/datos.service';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule, 
    MatInputModule, 
    MatTableModule
  ],
  templateUrl: './product-table.html',
  styleUrl: './product-table.scss',
})
export class ProductTable implements OnInit, OnDestroy{
  
  productos: ProductModel[]=[]
  product: ProductModel|null = null
  private _productUseCase = inject(ProductUseCase)
  private _dialog = inject(MatDialog)
  private _authService = inject(AuthService) 
  private _productService = inject(ProductService)
  private _datosService = inject(DatosService)
  //private _readDocumentService = inject(ReadDocumentService)
  //userTaller: UserModel|null=null
  userTaller: string = ''
  subscriptionGetAll = Subscription.EMPTY
  subscriptionGetByModel = Subscription.EMPTY
  subscriptionGetByMarca = Subscription.EMPTY
  modelo = signal<string>('')
  marca = signal<string>('')

  displayedColumns: string[] = ['Nro','marca', 'modelo','acciones'];
  dataSource = new MatTableDataSource();
  onDestroy$: Subject<boolean>= new Subject()
  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter(usuario => usuario !== null),
      take(1)).subscribe(usuario => {
        this.userTaller = usuario.taller
        this.getAll()
      })
    //this.getAll()
    //this.getAuth()
  }

  ngOnDestroy(): void {
    this.subscriptionGetAll.unsubscribe()
    this.subscriptionGetByModel.unsubscribe()
    this.subscriptionGetByMarca.unsubscribe()
    this.onDestroy$.next(true)

  }
  /*
  getAuth(){
    this._readDocumentService.getUsuarioTaller().subscribe(res=>{
      this.userTaller = res
      this.getAll()
    })
  }
    */

  getAll(){
    /*
    if(this.userTaller)
    this.subscriptionGetAll = this._productUseCase.getAll(this.userTaller).subscribe(res=>{
      this.productos = res;
    })*/

    this._datosService.productos$.pipe(
          takeUntil(this.onDestroy$)
        ).subscribe(res=>{
          this.dataSource.data = res
        })
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  getAllByMarca(){
    if(this.userTaller){
      if(this.marca() === ''){

      } else if(this.marca() === 'Todos'){
        this.getAll()
      } else {
        this.subscriptionGetByMarca= this._productUseCase.searchProductByMarca(this.userTaller,this.marca()).subscribe(res=>{
          if(res){
            this.productos = res
            setTimeout(()=>{
              this.marca.set('')
            },50)
          }
        })
      }
      
    }
  }

  getByModel(){
    if(this.userTaller){
      this.subscriptionGetByModel = this._productUseCase.searchProductByModel(this.userTaller, this.modelo()).subscribe(res=>{
        if(res){
          this.product = res
          this.productos.length = 0
          this.productos.push(this.product)
          this.modelo.set('')
        } else {
          this.modelo.set('')
        }
      })
    }    
  }

  updateProduct(product:ProductModel){
    this._productService.editForm(product)
    this._productService.editable = true
    this._dialog.open(ProductForm)
  }

  deleteProduct(product:ProductModel){
    const confirmado = confirm(`Seguro que desea eliminar el producto ${product.modelo}`)
    if(!confirmado) return
    if(this.userTaller)
    this._productUseCase.deleteProduct(this.userTaller,product.modelo).then(()=>{
      alert('Producto Eliminado')
      this.getAll()
    })
  }
  
}
