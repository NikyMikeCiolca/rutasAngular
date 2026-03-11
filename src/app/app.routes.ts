import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { Error404Component } from './pages/error404/error404.component';
import { ContactComponent } from './pages/contact/contact.component';
import { OurServicesComponent } from './pages/our-services/our-services.component';
import { WorkViewComponent } from './pages/work-view/work-view.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { ProductoViewComponent } from './pages/producto-view/producto-view.component';

export const routes: Routes = [
    {path: "", pathMatch: 'full', redirectTo: "home"}, // ESTA ES LA RUTA DE ENTRADA, EL INDEX.HTML, ESTO SIEMPRE ES ASI (FULL)
    {path: "home", component: HomeComponent},
    {path: "contacto", component: ContactComponent},
    {path: "servicios", component: OurServicesComponent},
    {path: "servicios/:seo", component:WorkViewComponent},
    {path: "productos", component:ProductosComponent },
    {path: "producto/:id", component: ProductoViewComponent },
    {path: "**", component: Error404Component} // PAGINA 404, SIEMPRE DEBE IR LA ÚLTIMA
];

/**
 * redirectTo: "home" -> Se hace para landing pages, por cuestiones de SEO
 * LA RUTA PRINCIPAL REDIRIGE A HOME
 * Pero da igual, la forma normal seria esta : {path: "", pathMatch: 'full', component: HomeComponent}
 */
