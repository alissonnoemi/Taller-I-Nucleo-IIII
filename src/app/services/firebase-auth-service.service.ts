import { Injectable } from '@angular/core';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../../config/config';

@Injectable({
  providedIn: 'root'
})
export class FirebaseAuthServiceService {
  login( datosUser: any){
    signInWithEmailAndPassword(auth, datosUser.correo, datosUser.contrasenia)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    alert('Acceso correcto')
    sessionStorage.setItem('token', 'true')
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage)
  });

  }

  registro(datosUser: any){
    createUserWithEmailAndPassword(auth, datosUser.correo, datosUser.contrasenia)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    alert('Registro correcto')
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage)
    // ..
  });

  }

  logout(){
    signOut(auth).then(() => {
      alert('Cierre de sesión correcto')
      sessionStorage.removeItem('token')
  // Sign-out successful.
}).catch((error) => {
  // An error happened.
  alert(error)
});
  }
  constructor() { }
}
