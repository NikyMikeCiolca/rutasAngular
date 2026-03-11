import { Component, inject, signal } from '@angular/core';
import { ProductosService } from '../../services/productos.service';
import { IProducto } from '../../interfaces/iproducto.interface';
import { ProductCardComponent } from "../../components/product-card/product-card.component";

@Component({
  selector: 'app-productos',
  imports: [ProductCardComponent],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css',
})
export class ProductosComponent {

  productosServices = inject(ProductosService);
  misProductos = signal<IProducto[]>([]);

  ngOnInit() {
    this.misProductos.set(this.productosServices.getAll());
  }

}
