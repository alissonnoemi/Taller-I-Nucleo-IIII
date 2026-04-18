import { Component, inject, Inject } from '@angular/core';
import { FirebaseAuthServiceService } from '../../services/firebase-auth-service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private servicio = inject(FirebaseAuthServiceService)
  correo=""
  contrasenia=""
  acceso = sessionStorage.getItem('token')

  login( datos :any){
    this.servicio.login(datos.value)
  }

  logout(){
    this.servicio.logout()
    location.reload()
  }

}
