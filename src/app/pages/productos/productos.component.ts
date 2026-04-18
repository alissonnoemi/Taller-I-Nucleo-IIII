import { Component, inject } from '@angular/core';
import { ProductoServiceService } from '../../services/producto-service.service';
import { CommonModule } from '@angular/common';
import { FirebaseDataServiceService } from '../../services/firebase-data-service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {
  private servicio = inject(ProductoServiceService)
  productos = this.servicio.getProducto()

  buscar= ""
  
  private servicioFirebaseData = inject(FirebaseDataServiceService) 
  guardar (producto : any){
    this.servicioFirebaseData.guardarServicio(producto)
  }
}
