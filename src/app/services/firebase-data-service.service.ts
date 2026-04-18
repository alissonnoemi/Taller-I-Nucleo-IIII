import { Injectable } from '@angular/core';
import { getDatabase, onValue, ref, remove, set, update } from 'firebase/database';
import { db } from '../../config/config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FirebaseDataServiceService {
  guardarServicio(producto: any) {
    const db = getDatabase();
    set(ref(db, 'producto/' + producto.id), {
      nombre: producto.nombre,
      ciudad: producto.proveedor.ubicacion.ciudad,
      precio: producto.info.precio
    });
  }

  getServicios(): Observable<any> {
    let carrito: any
    const starCountRef = ref(db, 'producto/');
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();
      carrito = data
    });
    return carrito
  }
  putServicios(producto: any) {
    update(ref(db, 'producto/' + producto.id), {
      nombre: producto.nombre,
      ciudad: producto.ciudad,
      precio: producto.precio
    });
  }
  deleteServicios(id: string) {
    remove(ref(db, 'producto/' + id));
  }
  getServiciosLeer(id: any): Observable<any> {
    return new Observable(observer => {
      const starCountRef = ref(db, 'producto/' + id);
      onValue(starCountRef, (snapshot) => {
        const data = snapshot.val();
        observer.next(data);
      }, (error) => {
        observer.error(error);
      });
    });
  }
}
