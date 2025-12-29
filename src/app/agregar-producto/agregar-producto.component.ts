import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../producto';
import { ProductoService } from '../producto.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agregar-producto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './agregar-producto.component.html',
})
export class AgregarProductoComponent {
  producto: Producto = new Producto();

  private productoService = inject(ProductoService);
  private enrutador = inject(Router); //Usado para redirigir una vez agregado el producto

  onSubmit(){
    this.guardarProducto();
  }

  guardarProducto(){
    this.productoService.agregarProducto(this.producto).subscribe({
      next: (dato) => {
        console.log(dato);
        this.listaProductos();
      },
      error: (error) => console.error('Error al agregar producto:', error)
    });
  }

  listaProductos(){
    this.enrutador.navigate(['/productos']);
  }
}
