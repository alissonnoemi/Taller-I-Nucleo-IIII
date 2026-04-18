import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FirebaseAuthServiceService } from '../../services/firebase-auth-service.service';
import { FirebaseDataServiceService } from '../../services/firebase-data-service.service';

@Component({
  selector: 'app-detalles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './detalles.component.html',
  styleUrl: './detalles.component.css'
})
export class DetallesComponent implements OnInit {
  private ruta = inject(ActivatedRoute);
  private servicio = inject(FirebaseDataServiceService);
  private router = inject(Router);

  id = this.ruta.snapshot.paramMap.get('id')!;

  nombre = '';
  ciudad = '';
  precio = 0;

  ngOnInit() {
    this.servicio.getServiciosLeer(this.id).subscribe((data: any) => {
      if (data) {
        this.nombre = data.nombre;
        this.ciudad = data.ciudad;
        this.precio = data.precio;
      }
    });
  }

  editarServicio() {
    this.servicio.putServicios({
      id: this.id,
      nombre: this.nombre,
      ciudad: this.ciudad,
      precio: this.precio,
      precioTexto: this.precio + ' USD',
    });
    alert('Actualización exitosa');

    this.router.navigate(['/carrito']);
  }
}
