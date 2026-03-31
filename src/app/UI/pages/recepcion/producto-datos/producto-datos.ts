import { Component, input } from '@angular/core';
import { ProductModel } from '../../../../../domain/models/product.model';

@Component({
  selector: 'app-producto-datos',
  standalone: true,
  imports: [],
  templateUrl: './producto-datos.html',
  styleUrl: './producto-datos.scss',
})
export class ProductoDatos {
  producto = input.required<ProductModel|null>()
}
