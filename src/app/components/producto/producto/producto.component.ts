import { Component, Input } from '@angular/core';
import { Product } from '../../../models/producto.model';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css',
})
export class ProductCardComponent {
   @Input({required:true}) product!:Product;
}
