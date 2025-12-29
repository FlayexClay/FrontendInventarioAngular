import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from './producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private apiUrl = 'http://localhost:8080/inventario-app';
  private clienteHttp = inject(HttpClient);

  obtenerProductoLista(): Observable<Producto[]> {
    return this.clienteHttp.get<Producto[]>(`${this.apiUrl}/productos`);
  }

  agregarProducto(producto: Producto): Observable<Object> {
    return this.clienteHttp.post<Producto>(`${this.apiUrl}/productos`, producto);
  }
  
  obtenerProductoPorId(id: number){
    return this.clienteHttp.get<Producto>(`${this.apiUrl}/productos/${id}`);
  }
  
  editarProducto(id: number, producto: Producto){
    return this.clienteHttp.put<Producto>(`${this.apiUrl}/productos/${id}`, producto);
  }

  eliminarProducto(id: number): Observable<Object> {
    return this.clienteHttp.delete(`${this.apiUrl}/productos/${id}`);
  }

}
