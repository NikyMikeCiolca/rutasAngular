import { Injectable } from '@angular/core';
import { IWork } from '../interfaces/iwork.interface';
import { TRABAJOS } from '../db/nuestrosservicios.db';

@Injectable({
  providedIn: 'root',
})
export class Trabajos {
  
  // PASO POR VALOR (PARA NO PODER MODIFICAR)
  private trabajos: IWork[] = TRABAJOS; // EN EL SERVICIO ESTOY CARGANDO MI BASE DE DATOS

  // crear una funcion que me permite devolver todos los trabajos
  getAll(): IWork[] {
    return this.trabajos; // PASO POR REFERENCIA
  }

  // crear un metodo que devuelva un trabajo por su url o seo
  getByUrl(seo: string | undefined) : IWork | undefined  {
    return this.trabajos.find(trabajo => trabajo.seo === seo);
  }
}
