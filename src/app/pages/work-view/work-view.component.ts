import { Component, inject, input } from '@angular/core';
import { Trabajos } from '../../services/trabajos';
import { Router } from '@angular/router';
import { IWork } from '../../interfaces/iwork.interface';

@Component({
  selector: 'app-work-view',
  imports: [],
  templateUrl: './work-view.component.html',
  styleUrl: './work-view.component.css',
})
export class WorkViewComponent {
  // cuando cargue este componente tengo que capturar el valor dinamico de la ruta

  seo = input<string>(); // nuevo de angular, creamos un input con el mismo nombre que tiene la url relativa en routes.ts
  response!: IWork | undefined; // La exclamacion hace que no me obligue a declarar nada, por que no 
  trabajosServices = inject(Trabajos); 
  /* 
    Para poder hacer redirecciones en angular, 
    necesito inyectar el router, 
    que es un servicio de angular que me permite, 
    entre otras muchas cosas,
    hacer una redirección
  */
 
  router = inject(Router);
  
  ngOnInit() {
    // Comprobar que this.seo existe en la bbdd, quien tiene esa informacion
    this.response = this.trabajosServices.getByUrl(this.seo());
    if (!this.response) {
      this.router.navigate(['/error404']);
    }

  }

}
