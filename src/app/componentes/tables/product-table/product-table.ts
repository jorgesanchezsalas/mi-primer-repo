import { Component, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { ProductModel } from '../../../../domain/models/product.model';
import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { MatDialog } from '@angular/material/dialog';
import { ProductForm } from '../../formularios/product-form/product-form';
import { filter, Subject, Subscription, take, takeUntil } from 'rxjs';
import { UserModel } from '../../../../domain/models/user.model';
import { AuthService } from '../../../UI/services/auth.service';
import { ProductService } from '../../../UI/services/product';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DatosService } from '../../../UI/services/datos.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatDivider } from '@angular/material/divider';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatPaginator,
    MatDivider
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
  private _snackBar = inject(MatSnackBar)
  userTaller: string = ''
  subscriptionGetAll = Subscription.EMPTY
  subscriptionGetByModel = Subscription.EMPTY
  subscriptionGetByMarca = Subscription.EMPTY
  modelo = signal<string>('')
  marca = signal<string>('')

  displayedColumns: string[] = ['marca', 'modelo','acciones'];
  dataSource = new MatTableDataSource();
  onDestroy$: Subject<boolean>= new Subject()

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this._authService.usuario.pipe(
      filter((usuario): usuario is UserModel => !!usuario),
      take(1)).subscribe(usuario => {
        this.userTaller = usuario.taller
        this.getAll()
      })
    
  }

  ngOnDestroy(): void {
    this.subscriptionGetAll.unsubscribe()
    this.subscriptionGetByModel.unsubscribe()
    this.subscriptionGetByMarca.unsubscribe()
    this.onDestroy$.next(true)

  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  getAll(){
    this._datosService.productos$.pipe(
          takeUntil(this.onDestroy$)
        ).subscribe(res=>{
          this.dataSource.data = res
        })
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
      this._snackBar.open('Producto Eliminado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top',
        });
      this.getAll()
    })
  }
  
}
