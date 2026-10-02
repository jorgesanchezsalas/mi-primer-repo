import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductUseCase } from '../../../../domain/usecases/product-use-case';
import { ProductService } from '../../../UI/services/product';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ProductModel } from '../../../../domain/models/product.model';
import { AuthService } from '../../../UI/services/auth.service';
import { filter, take } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm {

  private _productUseCase = inject(ProductUseCase)
  private _productService = inject(ProductService)
  private _authService = inject(AuthService)
  private _dialogRef = inject(MatDialogRef<ProductForm>);
  private _snackBar = inject(MatSnackBar)
  userTaller: string= ''
  isEdit = this._productService.editable
  productForm = this._productService.productForm

  constructor(){
    if(!this.isEdit){
      this.productForm.reset()
    }
    this._authService.usuario.pipe(
      filter(usuario=>usuario!==null),
      take(1)).subscribe(usuario=>{
        if(usuario){
          this.userTaller = usuario.taller
        }
      })
    
  }


  addProduct(){
    if(this.userTaller){
      const product: ProductModel = {
        marca: this.capitalizarTexto(this.productForm.value.marca),
        modelo: this.capitalizarTexto(this.productForm.value.modelo)
      }
      if(this.isEdit){
        this._productUseCase.updateProduct(this.userTaller,product.modelo,product).then(()=>{
          this._snackBar.open('Producto actualizado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top', 
        });

        this.closeForm(true);
        })
      } else {
        this._productUseCase.addProduct(this.userTaller,product).then(()=>{
        this._snackBar.open('Producto adicionado con éxito', 'Cerrar', {
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top', 
        });

        this.closeForm(true);
        this.productForm.reset()
      })
      }
    }

  }
  
  capitalizarTexto(texto: string): string {
    if (!texto) return '';
    return texto
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
      .join(' ')
  }

  closeForm(result: boolean = false): void {
    this._dialogRef.close(result);
  }
}
