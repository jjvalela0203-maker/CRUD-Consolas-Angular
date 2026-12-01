import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductForm } from './products/product-form/product-form';
import { UptProductForm } from './products/upt-product-form/upt-product-form';
import { ProductsCard } from './products/products-card/products-card';
@Component({
  imports: [RouterOutlet, ProductForm, UptProductForm, ProductsCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('crud-productos');
  protected readonly products = signal([
    { id: 1, name: 'Nintendo 3DS', price: 500000 },
    { id: 2, name: 'Nintendo DS', price: 200000},
    { id: 3, name: 'Nintendo Switch', price: 1800000},
  ])

  protected readonly showMenu = signal(false);
  protected readonly productoEditando = signal<{ id: number, name: string, price: number } | null>(null);

  agregarProducto(nuevo: { name: string, price: number }) {
    const nuevoId = this.products().length + 1;
    this.products.update(lista => [...lista, { id: nuevoId, ...nuevo }]);
    this.showMenu.set(false);
  }

  actualizarProducto(editado: { id: number, name: string, price: number }) {
    this.products.update(lista =>
      lista.map(item => item.id === editado.id ? editado : item)
    );
    this.productoEditando.set(null);
  }
}

