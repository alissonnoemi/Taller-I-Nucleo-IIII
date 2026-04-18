import { Component, inject } from '@angular/core';
import { ProductoServiceService } from '../../services/producto-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {
  private servicio = inject(ProductoServiceService)
  productos = this.servicio.getProducto()
  ngOnInit() {
    console.log(this.productos)
  }
}
