import { Component, input, output} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-products-card',
  styleUrl: './products-card.css',
  templateUrl: './products-card.html',
})
export class ProductsCard{
readonly producto = input.required<{ id: number, name: string, price: number }>();
readonly editar = output<{ id: number, name: string, price: number }>();
}
