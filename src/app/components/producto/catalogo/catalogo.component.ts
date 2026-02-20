import { Component, inject } from '@angular/core'; 
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductCardComponent } from '../producto/producto.component';
import { ProductsService } from '../../../services/producto.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css'],
})
export class CatalogoComponent {
  // Inyectamos el servicio primero
  private productsService = inject(ProductsService);

  // Ahora sí podemos usarlo para crear el Signal
  products = toSignal(this.productsService.getAll(), { initialValue: [] });
}

