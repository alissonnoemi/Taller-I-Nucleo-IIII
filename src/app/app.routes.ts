import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { Error404Component } from './pages/error404/error404.component';
import { loginGuardsGuard } from './guards/login-guards.guard';

export const routes: Routes = [
    {path:'home', component: HomeComponent},
    {path:'productos', component: ProductosComponent, canActivate:[loginGuardsGuard]},
    {path:'login', component: LoginComponent},
    {path:'registro', component: RegistroComponent},

    {path:'**', component: Error404Component}
];
