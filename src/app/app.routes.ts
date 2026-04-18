import { Routes, CanActivateFn } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { Error404Component } from './pages/error404/error404.component';
import { loginGuardsGuard } from './guards/login-guards.guard';
import { CarritoComponent } from './pages/carrito/carrito.component';
import { DetallesComponent } from './pages/detalles/detalles.component';

export const routes: Routes = [
    {path:'home', component: HomeComponent},
    {path:'productos', component: ProductosComponent, canActivate:[loginGuardsGuard]},
    {path:'login', component: LoginComponent},
    {path:'registro', component: RegistroComponent},
    {path:'carrito', component: CarritoComponent, canActivate:[loginGuardsGuard]},
    {path:'detalles/:id', component: DetallesComponent, canActivate:[loginGuardsGuard]},

    {path:'**', component: Error404Component}
];
