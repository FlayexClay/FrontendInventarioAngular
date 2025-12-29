import { Component, inject } from '@angular/core';
import { Producto } from '../producto';
import { ProductoService } from '../producto.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-producto-lista',
  standalone: true,
  imports: [],
  templateUrl: './producto-lista.component.html',
})
export class ProductoListaComponent {
  productos: Producto[];

  private productoService = inject(ProductoService);
  private enrutador = inject(Router); //Usado para redirigir una vez agregado el producto


  ngOnInit() {
    //Cargando productos 
    this.obtenerProductos();
  }

  private obtenerProductos() : void {
    this.productoService.obtenerProductoLista().subscribe(
      {
        next: (datos) => {
          this.productos = datos;
        },
        error: (error) => {
          console.error('Error al cargar productos:', error);
        }
      }
    );
  }

  editarProducto(id: number){
    this.enrutador.navigate(['/editar-producto', id]);
  }

  eliminarProducto(id: number){
    this.productoService.eliminarProducto(id).subscribe({
      next: (dato) => {
        console.log(dato);
        this.obtenerProductos(); //Actualizar la lista de productos después de eliminar
      },
      error: (error) => console.error('Error al eliminar producto:', error)
    })
  }
}
