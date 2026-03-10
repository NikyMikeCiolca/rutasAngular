import { Component, inject } from '@angular/core';
import { IWork } from '../../interfaces/iwork.interface';
import { Trabajos } from '../../services/trabajos';
import { WorkCardComponent } from '../../components/work-card/work-card.component';

@Component({
  selector: 'app-our-services',
  imports: [WorkCardComponent],
  templateUrl: './our-services.component.html',
  styleUrl: './our-services.component.css',
})
export class OurServicesComponent {

  // aqui tengo que cargar los datos de los trabajos
  arrayTrabajos: IWork[] = []; // Array que se crea vacio para recibir los servicios
  trabajosService = inject(Trabajos); // Inyectamos el servicio 'trabajos.ts' dentro de la carpeta 'services'


  ngOnInit() {
    // quiero llenar el array de datos llamando al servicio y el servicio de datos se inyecta
    this.arrayTrabajos = this.trabajosService.getAll();

  }

}
