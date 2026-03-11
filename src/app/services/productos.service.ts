import { Injectable } from '@angular/core';
import { IProducto } from '../interfaces/iproducto.interface';
import { PRODUCTOS } from '../db/productos.db';

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  
  private productos: IProducto[] = PRODUCTOS;
  
  
  getAll() : IProducto[] {
    return this.productos;
  }

  getById(id:number): IProducto | undefined {
    return this.productos.find(producto => producto.id === id)
  }
}
