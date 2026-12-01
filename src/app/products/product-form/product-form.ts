import { Component, output} from '@angular/core';
import { PristineChangeEvent } from '@angular/forms';

@Component({
  imports: [],
  selector: 'app-product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})
export class ProductForm {
  productoCreado = output<{ name: string; price: number }>();
  cancelar = output<void>();
  guardar(name: string, price: string) {
    if (name === '' || price === '') return;

    this.productoCreado.emit({
      name: name,
      price: Number(price)
    });
  }
}

