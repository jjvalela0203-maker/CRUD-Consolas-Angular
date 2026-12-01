import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-upt-product-form',
  styleUrl: './upt-product-form.css',
  templateUrl: './upt-product-form.html',
})
export class UptProductForm {
  producto = input.required<{ id: number, name: string, price: number }>();

  productoActualizado = output<{ id: number, name: string, price: number }>();
  cancelar = output<void>();

  guardar(nuevoNombre: string, nuevoPrecio: string) {
    if (nuevoNombre === '' || nuevoPrecio === '') return;

    this.productoActualizado.emit({
      id: this.producto().id, // Mantenemos el ID original
      name: nuevoNombre,
      price: Number(nuevoPrecio)
    });
  }
}
