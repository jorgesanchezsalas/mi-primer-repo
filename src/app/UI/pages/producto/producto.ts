import { Component, inject, ViewChild } from '@angular/core';
import { ClientService } from '../../services/client';
import { ClientUseCase } from '../../../../domain/usecases/client-use-case';
import { ClientForm } from "../../../componentes/formularios/client-form/client-form";
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { ProductTable } from '../../../componentes/tables/product-table/product-table';
import { ProductForm } from '../../../componentes/formularios/product-form/product-form';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-producto',
  standalone: true,
  imports: [
    MatButtonModule, MatDividerModule, MatIconModule,
    ProductTable
],
  templateUrl: './producto.html',
  styleUrl: './producto.scss',
})
export class Producto {

  private _dialog = inject(MatDialog)
  private _productService = inject(ProductService)

  addItem(){
    this._productService.editable = false
    this._dialog.open(ProductForm)
  }
  /*
 @ViewChild(ProductTable) private _producTable?: ProductTable

  addItem(){
    const dialogRef = this._dialog.open(ProductForm)
    dialogRef.afterClosed().subscribe(() => {
      this._producTable?.getAll()
    })
    
  }
*/
}
