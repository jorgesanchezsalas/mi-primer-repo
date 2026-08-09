import { Component } from '@angular/core';
import { Producto } from '../../pages/producto/producto';

@Component({
  selector: 'app-admin-productos',
  standalone: true,
  imports: [
    Producto
  ],
  templateUrl: './admin-productos.component.html',
  styleUrl: './admin-productos.component.scss'
})
export class AdminProductosComponent {

}
