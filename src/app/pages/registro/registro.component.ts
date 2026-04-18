import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FirebaseAuthServiceService } from '../../services/firebase-auth-service.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {
  private servicio = inject(FirebaseAuthServiceService)

  correo=""
  contrasenia=""

  registro(datos : any){
    this.servicio.registro(datos.value)
  }

}
