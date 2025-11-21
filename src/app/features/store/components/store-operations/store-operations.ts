import { Component } from '@angular/core';
import { Store } from '../../services/store';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-store-operations',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './store-operations.html',
  styleUrl: './store-operations.scss',
})
export class StoreOperations {

  productId: number = 0;
  quantity: number = 1;

  constructor(private storeService: Store) {}

  sell() {
    this.storeService.sellProduct(this.productId, this.quantity).subscribe({
      next: () => alert('Producto vendido'),
      error: () => alert('Error al vender el producto')
    });
  }

  order() {
    this.storeService.orderProduct(this.productId, this.quantity).subscribe({
      next: () => alert('Producto pedido'),
      error: () => alert('Error al pedir el producto')
    });
  }
}
