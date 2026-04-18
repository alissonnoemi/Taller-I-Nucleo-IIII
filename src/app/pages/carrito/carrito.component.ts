import { Component, inject, OnInit } from '@angular/core';
import { FirebaseDataServiceService } from '../../services/firebase-data-service.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent implements OnInit {
  private service = inject(FirebaseDataServiceService)
  carrito = this.service.getServicios()

  carritoArray = Object.entries(this.carrito).map(([key, val]) => ({
    id: key,
    nombre: val.nombre,
    ciudad: val.ciudad,
    precio: val.precio
  }))

  total: number = 0

  ngOnInit() {
    this.total = this.carritoArray.reduce((suma, item) => suma + (item.precio || 0), 0)
  }

  eliminarServicio = (id : string) => {
    this.service.deleteServicios(id)
    location.reload()
  }
}
