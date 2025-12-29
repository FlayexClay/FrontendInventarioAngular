import { Component, inject } from '@angular/core';
import { Producto } from '../producto';
import { ProductoService } from '../producto.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editar-producto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './editar-producto.component.html',
})
export class EditarProductoComponent {
  
  producto : Producto = new Producto();
  id : number;

  private productoService = inject(ProductoService);
  private ruta = inject(ActivatedRoute);
  private enrutador = inject(Router); //Usado para redirigir una vez editado el producto 

  ngOnInit(){
    this.id = this.ruta.snapshot.params['id'];
    this.productoService.obtenerProductoPorId(this.id).subscribe({
      next: (data) => this.producto = data,
      error: (errores) => console.error(errores)
    });
  }

  onSubmit(){
    //editar producto
    this.guardarProducto();
  }

  guardarProducto(){
    this.productoService.editarProducto(this.id, this.producto).subscribe({
      next: (dato) => {
        console.log(dato);
        this.listaProductos();
      },
      error: (error) => console.error('Error al editar producto:', error)
    });
  }

  listaProductos(){
    this.enrutador.navigate(['/productos']);  
  }
}
