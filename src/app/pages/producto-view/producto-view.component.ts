import { Component, inject, input, signal } from '@angular/core';
import { ProductosService } from '../../services/productos.service';
import { IProducto } from '../../interfaces/iproducto.interface';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-producto-view',
  imports: [RouterLink],
  templateUrl: './producto-view.component.html',
  styleUrl: './producto-view.component.css',
})
export class ProductoViewComponent {

  // capturar la parte dinamica, variable de la ruta
  // primero configurar config.ts para aceptar input signals en la ruta

  // es un string por que capturamos el id de la url y la url es un string
  id = input<string>();

  // inyecto el servicio

  productosService = inject(ProductosService);
  producto! : IProducto | undefined;

  ngOnInit() {
    let idProducto = Number(this.id());

    // con este id tengo que llamar al servicio, por que es el que tiene los datos
    this.producto = this.productosService.getById(idProducto);
    console.log(this.producto);

  }
}
